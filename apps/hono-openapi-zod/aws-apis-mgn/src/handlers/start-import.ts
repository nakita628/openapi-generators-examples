import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UninitializedAccountExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ConflictExceptionSchema,
  ValidationExceptionSchema,
  StartImportResponseSchema,
  S3BucketNameSchema,
  AccountIDSchema,
  S3KeySchema,
} from '../components'

export const startImportHandler = new Hono().post(
  '/StartImport',
  describeRoute({
    operationId: 'StartImport',
    description: 'Start import.',
    responses: {
      '202': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartImportResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '483': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
      },
      '484': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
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
      clientToken: z
        .string()
        .min(0)
        .max(64)
        .meta({ description: 'Start import request client token.' })
        .exactOptional(),
      s3BucketSource: z
        .object({
          s3Bucket: z
            .intersection(
              S3BucketNameSchema,
              z.any().meta({ description: 'S3 bucket source s3 bucket.' }),
            )
            .exactOptional(),
          s3BucketOwner: z
            .intersection(
              AccountIDSchema,
              z.any().meta({ description: 'S3 bucket source s3 bucket owner.' }),
            )
            .exactOptional(),
          s3Key: z
            .intersection(S3KeySchema, z.any().meta({ description: 'S3 bucket source s3 key.' }))
            .exactOptional(),
        })
        .meta({ description: 'S3 bucket source.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
