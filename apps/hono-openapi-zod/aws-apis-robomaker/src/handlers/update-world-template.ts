import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  UpdateWorldTemplateResponseSchema,
} from '../components'

export const updateWorldTemplateHandler = new Hono().post(
  '/updateWorldTemplate',
  describeRoute({
    operationId: 'UpdateWorldTemplate',
    description: 'Updates a world template.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateWorldTemplateResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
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
      template: z
        .string()
        .regex(/arn:.*/)
        .min(1)
        .max(1224)
        .meta({ description: 'The Amazon Resource Name (arn) of the world template to update.' }),
      name: z
        .string()
        .regex(/.*/)
        .min(0)
        .max(255)
        .meta({ description: 'The name of the template.' })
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
