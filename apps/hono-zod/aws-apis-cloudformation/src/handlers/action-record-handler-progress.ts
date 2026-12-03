import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionRecordHandlerProgressHandler = new Hono()
  .get(
    '/#Action=RecordHandlerProgress',
    sValidator(
      'query',
      z.object({
        BearerToken: z.string().min(1).max(128),
        OperationStatus: z.enum(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED']),
        CurrentOperationStatus: z
          .enum(['PENDING', 'IN_PROGRESS', 'SUCCESS', 'FAILED'])
          .exactOptional(),
        StatusMessage: z.string().max(1024).exactOptional(),
        ErrorCode: z
          .enum([
            'NotUpdatable',
            'InvalidRequest',
            'AccessDenied',
            'InvalidCredentials',
            'AlreadyExists',
            'NotFound',
            'ResourceConflict',
            'Throttling',
            'ServiceLimitExceeded',
            'NotStabilized',
            'GeneralServiceException',
            'ServiceInternalError',
            'NetworkFailure',
            'InternalFailure',
            'InvalidTypeConfiguration',
            'HandlerInternalFailure',
            'NonCompliant',
            'Unknown',
            'UnsupportedTarget',
          ])
          .exactOptional(),
        ResourceModel: z.string().min(1).max(16384).exactOptional(),
        ClientRequestToken: z
          .string()
          .regex(/[a-zA-Z0-9][-a-zA-Z0-9]*/)
          .min(1)
          .max(128)
          .exactOptional(),
        Action: z.literal('RecordHandlerProgress'),
        Version: z.literal('2010-05-15'),
      }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RecordHandlerProgress',
    sValidator(
      'query',
      z.object({ Action: z.literal('RecordHandlerProgress'), Version: z.literal('2010-05-15') }),
    ),
    sValidator(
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
    (c) => { throw new Error('Not implemented') },
  )
