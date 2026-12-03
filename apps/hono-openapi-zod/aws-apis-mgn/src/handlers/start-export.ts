import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  UninitializedAccountExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ValidationExceptionSchema,
  StartExportResponseSchema,
} from '../components'

export const startExportHandler = new Hono().post(
  '/StartExport',
  describeRoute({
    operationId: 'StartExport',
    description: 'Start export.',
    responses: {
      '202': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartExportResponseSchema) } },
      },
      '480': {
        description: 'UninitializedAccountException',
        content: { 'application/json': { schema: resolver(UninitializedAccountExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'ServiceQuotaExceededException',
        content: { 'application/json': { schema: resolver(ServiceQuotaExceededExceptionSchema) } },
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
      s3Bucket: z
        .string()
        .regex(/^[a-zA-Z0-9.\-_]{1,255}$/)
        .meta({ description: 'Start export request s3 bucket.' }),
      s3BucketOwner: z
        .string()
        .regex(/[0-9]{12,}/)
        .length(12)
        .meta({ description: 'Start export request s3 bucket owner.' })
        .exactOptional(),
      s3Key: z
        .string()
        .regex(/^[^\x00]{1,1020}\.csv$/)
        .meta({ description: 'Start export request s3key.' }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
