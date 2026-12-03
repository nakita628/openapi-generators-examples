import { t, type UnwrapSchema } from 'elysia'

export const ApiKeyModel = {
  ApiKeyUpdateCurrentBody: t.Form({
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

export type ApiKeyModel = { [k in keyof typeof ApiKeyModel]: UnwrapSchema<(typeof ApiKeyModel)[k]> }
