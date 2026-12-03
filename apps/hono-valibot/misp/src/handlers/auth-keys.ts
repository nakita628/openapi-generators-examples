import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: PageSearchFilterSchema,
          limit: LimitSearchFilterSchema,
          id: AuthKeyIdSchema,
          uuid: UUIDSchema,
          authkey_start: v.pipe(
            v.string(),
            v.description('Search term matching the first 4 characters of the authkey'),
          ),
          authkey_end: v.pipe(
            v.string(),
            v.description('Search term matching the last 4 characters of the authkey'),
          ),
          created: DateRestSearchFilterSchema,
          expiration: DateRestSearchFilterSchema,
          read_only: IsReadOnlySchema,
          user_id: UserIdSchema,
          comment: v.string(),
          allowed_ips: v.pipe(
            v.string(),
            v.description('Stringified JSON array of the IP addresses.'),
            v.metadata({ examples: ['["127.0.0.1","127.0.0.2"]'] }),
          ),
          last_used: DateRestSearchFilterSchema,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth_keys/add/:userId',
    sValidator('param', v.object({ userId: UserIdSchema })),
    sValidator(
      'json',
      v.partial(
        v.object({
          uuid: UUIDSchema,
          read_only: IsReadOnlySchema,
          user_id: UserIdSchema,
          comment: v.string(),
          allowed_ips: v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.description('IP address'),
                v.metadata({ examples: ['127.0.0.1'] }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth_keys/view/:authKeyId',
    sValidator('param', v.object({ authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth_keys/edit/:authKeyId',
    sValidator('param', v.object({ authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]) })),
    sValidator(
      'json',
      v.partial(
        v.object({
          read_only: IsReadOnlySchema,
          comment: v.string(),
          allowed_ips: v.nullable(
            v.array(
              v.pipe(
                v.string(),
                v.description('IP address'),
                v.metadata({ examples: ['127.0.0.1'] }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth_keys/delete/:authKeyId',
    sValidator('param', v.object({ authKeyId: v.union([AuthKeyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
