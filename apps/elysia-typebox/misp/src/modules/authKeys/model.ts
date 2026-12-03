import { t, type UnwrapSchema } from 'elysia'
import {
  AuthKeySchema,
  AuthKeyIdSchema,
  DateRestSearchFilterSchema,
  IsReadOnlySchema,
  LimitSearchFilterSchema,
  OrganisationIdSchema,
  PageSearchFilterSchema,
  UUIDSchema,
  UserIdSchema,
} from '../../components/schemas'

export const AuthKeysModel = {
  getAuthKeysResponse200: t.Array(
    t.Object({
      AuthKey: t.Optional(AuthKeySchema),
      User: t.Optional(
        t.Object({
          id: t.Optional(UserIdSchema),
          email: t.Optional(t.String({ format: 'email' })),
        }),
      ),
    }),
  ),
  searchAuthKeysBody: t.Object({
    page: t.Optional(PageSearchFilterSchema),
    limit: t.Optional(LimitSearchFilterSchema),
    id: t.Optional(AuthKeyIdSchema),
    uuid: t.Optional(UUIDSchema),
    authkey_start: t.Optional(
      t.String({ description: 'Search term matching the first 4 characters of the authkey' }),
    ),
    authkey_end: t.Optional(
      t.String({ description: 'Search term matching the last 4 characters of the authkey' }),
    ),
    created: t.Optional(DateRestSearchFilterSchema),
    expiration: t.Optional(DateRestSearchFilterSchema),
    read_only: t.Optional(IsReadOnlySchema),
    user_id: t.Optional(UserIdSchema),
    comment: t.Optional(t.String()),
    allowed_ips: t.Optional(
      t.String({
        example: '["127.0.0.1","127.0.0.2"]',
        description: 'Stringified JSON array of the IP addresses.',
      }),
    ),
    last_used: t.Optional(DateRestSearchFilterSchema),
  }),
  searchAuthKeysResponse200: t.Array(
    t.Object({
      AuthKey: t.Optional(AuthKeySchema),
      User: t.Optional(
        t.Object({
          id: t.Optional(UserIdSchema),
          email: t.Optional(t.String({ format: 'email' })),
        }),
      ),
    }),
  ),
  addAuthKeyParams: t.Object({
    userId: t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
  }),
  addAuthKeyBody: t.Object({
    uuid: t.Optional(UUIDSchema),
    read_only: t.Optional(IsReadOnlySchema),
    user_id: t.Optional(UserIdSchema),
    comment: t.Optional(t.String()),
    allowed_ips: t.Optional(
      t.Union([t.Array(t.String({ example: '127.0.0.1', description: 'IP address' })), t.Null()]),
    ),
  }),
  addAuthKeyResponse200: t.Object({ AuthKey: t.Optional(AuthKeySchema) }),
  getAuthKeyByIdParams: t.Object({
    authKeyId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  getAuthKeyByIdResponse200: t.Object({
    AuthKey: t.Optional(AuthKeySchema),
    User: t.Optional(
      t.Object({
        id: t.Optional(UserIdSchema),
        org_id: t.Optional(t.Union([OrganisationIdSchema, t.Null()])),
        email: t.Optional(t.Union([t.String({ format: 'email' }), t.Null()])),
      }),
    ),
  }),
  editAuthKeyParams: t.Object({
    authKeyId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  editAuthKeyBody: t.Object({
    read_only: t.Optional(IsReadOnlySchema),
    comment: t.Optional(t.String()),
    allowed_ips: t.Optional(
      t.Union([t.Array(t.String({ example: '127.0.0.1', description: 'IP address' })), t.Null()]),
    ),
  }),
  editAuthKeyResponse200: t.Object({
    AuthKey: t.Optional(AuthKeySchema),
    User: t.Optional(
      t.Object({
        id: t.Optional(UserIdSchema),
        org_id: t.Optional(t.Union([OrganisationIdSchema, t.Null()])),
        email: t.Optional(t.Union([t.String({ format: 'email' }), t.Null()])),
      }),
    ),
  }),
  deleteAuthKeyParams: t.Object({
    authKeyId: t.Union([
      t.String({ pattern: '^\\d+$', maxLength: 10, example: '12345' }),
      t.String({ format: 'uuid', example: 'c99506a6-1255-4b71-afa5-7b8ba48c3b1b' }),
    ]),
  }),
  deleteAuthKeyResponse200: t.Object({
    saved: t.Optional(t.Boolean()),
    success: t.Optional(t.Boolean()),
    name: t.Optional(t.String({ example: 'AuthKey deleted.' })),
    message: t.Optional(t.String({ example: 'AuthKey deleted.' })),
    url: t.Optional(t.String({ example: '/auth_keys/delete/1234' })),
  }),
} as const

export type AuthKeysModel = {
  [k in keyof typeof AuthKeysModel]: UnwrapSchema<(typeof AuthKeysModel)[k]>
}
