import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator(
      'json',
      Type.Object({
        page: Type.Optional(PageSearchFilterSchema),
        limit: Type.Optional(LimitSearchFilterSchema),
        id: Type.Optional(AuthKeyIdSchema),
        uuid: Type.Optional(UUIDSchema),
        authkey_start: Type.Optional(
          Type.String({
            description: 'Search term matching the first 4 characters of the authkey',
          }),
        ),
        authkey_end: Type.Optional(
          Type.String({ description: 'Search term matching the last 4 characters of the authkey' }),
        ),
        created: Type.Optional(DateRestSearchFilterSchema),
        expiration: Type.Optional(DateRestSearchFilterSchema),
        read_only: Type.Optional(IsReadOnlySchema),
        user_id: Type.Optional(UserIdSchema),
        comment: Type.Optional(Type.String()),
        allowed_ips: Type.Optional(
          Type.String({
            description: 'Stringified JSON array of the IP addresses.',
            examples: ['["127.0.0.1","127.0.0.2"]'],
          }),
        ),
        last_used: Type.Optional(DateRestSearchFilterSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth_keys/add/:userId',
    tbValidator('param', Type.Object({ userId: UserIdSchema })),
    tbValidator(
      'json',
      Type.Object({
        uuid: Type.Optional(UUIDSchema),
        read_only: Type.Optional(IsReadOnlySchema),
        user_id: Type.Optional(UserIdSchema),
        comment: Type.Optional(Type.String()),
        allowed_ips: Type.Optional(
          Type.Union([
            Type.Array(Type.String({ description: 'IP address', examples: ['127.0.0.1'] })),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/auth_keys/view/:authKeyId',
    tbValidator('param', Type.Object({ authKeyId: Type.Union([AuthKeyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/auth_keys/edit/:authKeyId',
    tbValidator('param', Type.Object({ authKeyId: Type.Union([AuthKeyIdSchema, UUIDSchema]) })),
    tbValidator(
      'json',
      Type.Object({
        read_only: Type.Optional(IsReadOnlySchema),
        comment: Type.Optional(Type.String()),
        allowed_ips: Type.Optional(
          Type.Union([
            Type.Array(Type.String({ description: 'IP address', examples: ['127.0.0.1'] })),
            Type.Null(),
          ]),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/auth_keys/delete/:authKeyId',
    tbValidator('param', Type.Object({ authKeyId: Type.Union([AuthKeyIdSchema, UUIDSchema]) })),
    (c) => { throw new Error('Not implemented') },
  )
