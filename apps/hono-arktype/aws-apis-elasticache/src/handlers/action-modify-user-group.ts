import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { UserIdSchema } from '../components'

export const actionModifyUserGroupHandler = new Hono()
  .get(
    '/#Action=ModifyUserGroup',
    sValidator(
      'query',
      type({
        UserGroupId: 'string',
        'UserIdsToAdd?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
        ),
        'UserIdsToRemove?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(UserIdSchema).array()).and(type('unknown[] >= 1')),
        ),
        Action: "'ModifyUserGroup'",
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
    '/#Action=ModifyUserGroup',
    sValidator('query', type({ Action: "'ModifyUserGroup'", Version: "'2015-02-02'" })),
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
