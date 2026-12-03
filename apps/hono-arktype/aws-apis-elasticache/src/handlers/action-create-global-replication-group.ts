import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const actionCreateGlobalReplicationGroupHandler = new Hono()
  .get(
    '/#Action=CreateGlobalReplicationGroup',
    sValidator(
      'query',
      type({
        GlobalReplicationGroupIdSuffix: 'string',
        'GlobalReplicationGroupDescription?': 'string',
        PrimaryReplicationGroupId: 'string',
        Action: "'CreateGlobalReplicationGroup'",
        Version: "'2015-02-02'",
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
    '/#Action=CreateGlobalReplicationGroup',
    sValidator(
      'query',
      type({ Action: "'CreateGlobalReplicationGroup'", Version: "'2015-02-02'" }),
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
