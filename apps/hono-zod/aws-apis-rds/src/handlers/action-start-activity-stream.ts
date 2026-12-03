import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionStartActivityStreamHandler = new Hono()
  .get(
    '/#Action=StartActivityStream',
    sValidator(
      'query',
      z.object({
        ResourceArn: z.string(),
        Mode: z.enum(['sync', 'async']),
        KmsKeyId: z.string(),
        ApplyImmediately: z.stringbool().exactOptional(),
        EngineNativeAuditFieldsIncluded: z.stringbool().exactOptional(),
        Action: z.literal('StartActivityStream'),
        Version: z.literal('2014-10-31'),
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
    '/#Action=StartActivityStream',
    sValidator(
      'query',
      z.object({ Action: z.literal('StartActivityStream'), Version: z.literal('2014-10-31') }),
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
