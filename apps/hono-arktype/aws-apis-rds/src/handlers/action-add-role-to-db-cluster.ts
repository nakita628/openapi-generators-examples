import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionAddRoleToDbClusterHandler = new Hono()
  .get(
    '/#Action=AddRoleToDBCluster',
    sValidator(
      'query',
      type({
        DBClusterIdentifier: 'string',
        RoleArn: 'string',
        'FeatureName?': 'string',
        Action: "'AddRoleToDBCluster'",
        Version: "'2014-10-31'",
      }),
    ),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=AddRoleToDBCluster',
    sValidator('query', type({ Action: "'AddRoleToDBCluster'", Version: "'2014-10-31'" })),
    sValidator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
