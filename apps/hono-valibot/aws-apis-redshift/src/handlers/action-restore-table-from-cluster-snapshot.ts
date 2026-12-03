import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionRestoreTableFromClusterSnapshotHandler = new Hono()
  .get(
    '/#Action=RestoreTableFromClusterSnapshot',
    sValidator(
      'query',
      v.object({
        ClusterIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SnapshotIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SourceDatabaseName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SourceSchemaName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SourceTableName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        TargetDatabaseName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        TargetSchemaName: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        NewTableName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        EnableCaseSensitiveIdentifier: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Action: v.literal('RestoreTableFromClusterSnapshot'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=RestoreTableFromClusterSnapshot',
    sValidator(
      'query',
      v.object({
        Action: v.literal('RestoreTableFromClusterSnapshot'),
        Version: v.literal('2012-12-01'),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
