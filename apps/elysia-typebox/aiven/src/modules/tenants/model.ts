import { t, type UnwrapSchema } from 'elysia'

export const TenantsModel = {
  PublicPrivatelinkAvailabilityListParams: t.Object({ tenant: t.String() }),
  PublicStaticIPAvailabilityListParams: t.Object({ tenant: t.String() }),
  OsAvailablePluginsParams: t.Object({ tenant: t.String() }),
  OsAvailablePluginsResponse500: t.Object({
    message: t.Optional(t.String({ title: 'Human readable error message' })),
    errors: t.Optional(
      t.Array(
        t.Object({
          message: t.Optional(t.String({ title: 'Human readable error message' })),
          error_code: t.Optional(
            t.Literal('internal_server_error', {
              title:
                'Machine processable error code. Clients must be prepared to handle new codes.',
              description: 'internal_server_error: Internal server error',
            }),
          ),
        }),
        { title: 'List of error details. Typically there is only one element' },
      ),
    ),
  }),
  PgAvailableExtensionsParams: t.Object({ tenant: t.String() }),
} as const

export type TenantsModel = {
  [k in keyof typeof TenantsModel]: UnwrapSchema<(typeof TenantsModel)[k]>
}
