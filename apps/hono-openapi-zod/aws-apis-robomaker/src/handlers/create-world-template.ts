import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  LimitExceededExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  CreateWorldTemplateResponseSchema,
} from '../components'

export const createWorldTemplateHandler = new Hono().post(
  '/createWorldTemplate',
  describeRoute({
    operationId: 'CreateWorldTemplate',
    description: 'Creates a world template.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateWorldTemplateResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '484': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '485': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
    }),
  ),
  validator(
    'json',
    z.object({
      clientRequestToken: z
        .string()
        .regex(/[a-zA-Z0-9_\-=]*/)
        .min(1)
        .max(64)
        .meta({
          description:
            'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
        })
        .exactOptional(),
      name: z
        .string()
        .regex(/.*/)
        .min(0)
        .max(255)
        .meta({ description: 'The name of the world template.' })
        .exactOptional(),
      templateBody: z
        .string()
        .regex(/[\S\s]+/)
        .min(1)
        .max(262144)
        .meta({ description: 'The world template body.' })
        .exactOptional(),
      templateLocation: z
        .object({
          s3Bucket: z
            .intersection(
              S3BucketSchema,
              z.any().meta({ description: 'The Amazon S3 bucket name.' }),
            )
            .exactOptional(),
          s3Key: z
            .intersection(
              S3KeySchema,
              z
                .any()
                .meta({ description: 'The list of S3 keys identifying the data source files.' }),
            )
            .exactOptional(),
        })
        .meta({ description: 'Information about a template location.' })
        .exactOptional(),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the world template.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
