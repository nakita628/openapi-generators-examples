import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionStopDbInstanceAutomatedBackupsReplicationHandler = new Hono()
  .get(
    '/#Action=StopDBInstanceAutomatedBackupsReplication',
    sValidator(
      'query',
      v.object({
        SourceDBInstanceArn: v.string(),
        Action: v.literal('StopDBInstanceAutomatedBackupsReplication'),
        Version: v.literal('2014-10-31'),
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
    '/#Action=StopDBInstanceAutomatedBackupsReplication',
    sValidator(
      'query',
      v.object({
        Action: v.literal('StopDBInstanceAutomatedBackupsReplication'),
        Version: v.literal('2014-10-31'),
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
