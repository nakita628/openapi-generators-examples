import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const actionDeleteDbClusterHandler = new Hono()
  .get(
    '/#Action=DeleteDBCluster',
    sValidator(
      'query',
      z.object({
        DBClusterIdentifier: z.string(),
        SkipFinalSnapshot: z.stringbool().exactOptional(),
        FinalDBSnapshotIdentifier: z.string().exactOptional(),
        DeleteAutomatedBackups: z.stringbool().exactOptional(),
        Action: z.literal('DeleteDBCluster'),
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
    '/#Action=DeleteDBCluster',
    sValidator(
      'query',
      z.object({ Action: z.literal('DeleteDBCluster'), Version: z.literal('2014-10-31') }),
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
