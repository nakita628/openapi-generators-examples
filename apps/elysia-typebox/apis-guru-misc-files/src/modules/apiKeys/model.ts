import { t, type UnwrapSchema } from 'elysia'
import { ApiKeyEntitySchema } from '../../components/schemas'

export const ApiKeysModel = {
  GetApiKeysQuery: t.Object({
    user_id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    cursor: t.Optional(t.String()),
    per_page: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    sort_by: t.Optional(t.ObjectString({})),
    filter: t.Optional(t.ObjectString({})),
    filter_gt: t.Optional(t.ObjectString({})),
    filter_gteq: t.Optional(t.ObjectString({})),
    filter_like: t.Optional(t.ObjectString({})),
    filter_lt: t.Optional(t.ObjectString({})),
    filter_lteq: t.Optional(t.ObjectString({})),
  }),
  GetApiKeysResponse200: t.Array(ApiKeyEntitySchema),
  PostApiKeysBody: t.Form({
    description: t.Optional(
      t.String({ example: 'example', description: 'User-supplied description of API key.' }),
    ),
    expires_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'API Key expiration date' }),
    ),
    name: t.Optional(
      t.String({
        example: 'My Main API Key',
        description: 'Internal name for the API Key.  For your use.',
      }),
    ),
    path: t.Optional(
      t.String({
        example: 'shared/docs',
        description: 'Folder path restriction for this api key.',
      }),
    ),
    permission_set: t.Optional(
      t.UnionEnum(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app'], {
        example: 'full',
        description:
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        default: 'full',
      }),
    ),
    user_id: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: "User ID.  Provide a value of `0` to operate the current session's user.",
      }),
    ),
  }),
  GetApiKeysIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  DeleteApiKeysIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchApiKeysIdParams: t.Object({
    id: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  }),
  PatchApiKeysIdBody: t.Form({
    description: t.Optional(
      t.String({ example: 'example', description: 'User-supplied description of API key.' }),
    ),
    expires_at: t.Optional(
      t.Date({ example: '2000-01-01T01:00:00Z', description: 'API Key expiration date' }),
    ),
    name: t.Optional(
      t.String({
        example: 'My Main API Key',
        description: 'Internal name for the API Key.  For your use.',
      }),
    ),
    permission_set: t.Optional(
      t.UnionEnum(['none', 'full', 'desktop_app', 'sync_app', 'office_integration', 'mobile_app'], {
        example: 'full',
        description:
          'Permissions for this API Key.  Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations).  Additional permission sets may become available in the future, such as for a Site Admin to give a key with no administrator privileges.  If you have ideas for permission sets, please let us know.',
        default: undefined,
      }),
    ),
  }),
} as const

export type ApiKeysModel = {
  [k in keyof typeof ApiKeysModel]: UnwrapSchema<(typeof ApiKeysModel)[k]>
}
