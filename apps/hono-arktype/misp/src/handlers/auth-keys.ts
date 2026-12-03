import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  UserIdSchema,
  UUIDSchema,
  IsReadOnlySchema,
  PageSearchFilterSchema,
  LimitSearchFilterSchema,
  DateRestSearchFilterSchema,
  AuthKeyIdSchema,
} from '../components'

export const authKeysHandler = new Hono()
  .get('/auth_keys', (c) => { throw new Error('Not implemented') })
  .post(
    '/auth_keys',
    sValidator(
      'json',
      type({
        'page?': PageSearchFilterSchema,
        'limit?': LimitSearchFilterSchema,
        'id?': AuthKeyIdSchema,
        'uuid?': UUIDSchema,
        'authkey_start?': type('string').describe(
          'Search term matching the first 4 characters of the authkey',
        ),
        'authkey_end?': type('string').describe(
          'Search term matching the last 4 characters of the authkey',
        ),
        'created?': DateRestSearchFilterSchema,
        'expiration?': DateRestSearchFilterSchema,
        'read_only?': IsReadOnlySchema,
        'user_id?': UserIdSchema,
        'comment?': 'string',
        'allowed_ips?': type('string').describe('Stringified JSON array of the IP addresses.'),
        'last_used?': DateRestSearchFilterSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth_keys/add/:userId',
    sValidator('param', type({ userId: UserIdSchema })),
    sValidator(
      'json',
      type({
        'uuid?': UUIDSchema,
        'read_only?': IsReadOnlySchema,
        'user_id?': UserIdSchema,
        'comment?': 'string',
        'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth_keys/view/:authKeyId',
    sValidator('param', type({ authKeyId: type(AuthKeyIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth_keys/edit/:authKeyId',
    sValidator('param', type({ authKeyId: type(AuthKeyIdSchema).or(UUIDSchema) })),
    sValidator(
      'json',
      type({
        'read_only?': IsReadOnlySchema,
        'comment?': 'string',
        'allowed_ips?': type(type(type('string').describe('IP address')).array()).or('null'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth_keys/delete/:authKeyId',
    sValidator('param', type({ authKeyId: type(AuthKeyIdSchema).or(UUIDSchema) })),
    (c) => { throw new Error('Not implemented') },
  )
