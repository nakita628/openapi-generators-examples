import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ArnSchema,
  InvalidParameterExceptionSchema,
  ThrottlingExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagValueSchema,
  IdempotentParameterMismatchExceptionSchema,
  S3BucketSchema,
  S3KeySchema,
  ServiceUnavailableExceptionSchema,
  CreateWorldExportJobResponseSchema,
} from '../components'

export const createWorldExportJobHandler = new Hono().post(
  '/createWorldExportJob',
  describeRoute({
    operationId: 'CreateWorldExportJob',
    description: 'Creates a world export job.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateWorldExportJobResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'IdempotentParameterMismatchException',
        content: {
          'application/json': { schema: resolver(IdempotentParameterMismatchExceptionSchema) },
        },
      },
      '485': {
        description: 'ServiceUnavailableException',
        content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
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
      worlds: z
        .array(ArnSchema)
        .min(1)
        .max(100)
        .meta({
          description:
            'A list of Amazon Resource Names (arns) that correspond to worlds to export.',
        }),
      outputLocation: z
        .object({
          s3Bucket: z
            .intersection(
              S3BucketSchema,
              z.any().meta({ description: 'The S3 bucket for output.' }),
            )
            .exactOptional(),
          s3Prefix: z
            .intersection(
              S3KeySchema,
              z
                .any()
                .meta({
                  description:
                    'The S3 folder in the <code>s3Bucket</code> where output files will be placed.',
                }),
            )
            .exactOptional(),
        })
        .meta({ description: 'The output location.' }),
      iamRole: z
        .string()
        .regex(/arn:aws:iam::\w+:role\/.*/)
        .min(1)
        .max(255)
        .meta({
          description:
            'The IAM role that the world export process uses to access the Amazon S3 bucket and put the export.',
        }),
      tags: z
        .record(z.string(), TagValueSchema)
        .meta({
          description:
            'A map that contains tag keys and tag values that are attached to the world export job.',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
