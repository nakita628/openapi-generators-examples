import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionCreateGlobalClusterHandler = new Hono()
  .get(
    '/#Action=CreateGlobalCluster',
    sValidator(
      'query',
      z.object({
        GlobalClusterIdentifier: z
          .string()
          .regex(/[A-Za-z][0-9A-Za-z-:._]*/)
          .min(1)
          .max(255),
        SourceDBClusterIdentifier: z.string().exactOptional(),
        Engine: z.string().exactOptional(),
        EngineVersion: z.string().exactOptional(),
        DeletionProtection: z.stringbool().exactOptional(),
        DatabaseName: z.string().exactOptional(),
        StorageEncrypted: z.stringbool().exactOptional(),
        Action: z.literal('CreateGlobalCluster'),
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
    '/#Action=CreateGlobalCluster',
    sValidator(
      'query',
      z.object({ Action: z.literal('CreateGlobalCluster'), Version: z.literal('2014-10-31') }),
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
