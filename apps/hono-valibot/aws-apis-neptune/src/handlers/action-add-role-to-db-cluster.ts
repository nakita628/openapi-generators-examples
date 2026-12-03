import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const actionAddRoleToDbClusterHandler = new Hono()
  .get(
    '/#Action=AddRoleToDBCluster',
    sValidator(
      'query',
      v.object({
        DBClusterIdentifier: v.string(),
        RoleArn: v.string(),
        FeatureName: v.optional(v.string()),
        Action: v.literal('AddRoleToDBCluster'),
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
    '/#Action=AddRoleToDBCluster',
    sValidator(
      'query',
      v.object({ Action: v.literal('AddRoleToDBCluster'), Version: v.literal('2014-10-31') }),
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
