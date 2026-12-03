import { t, type UnwrapSchema } from 'elysia'
import { RoleSchema } from '../../components/schemas'

export const RolesModel = {
  getRolesQuery: t.Object({
    created_before: t.Optional(t.Date({ default: 'the date-time at which the request is made' })),
    limit: t.Optional(t.Number({ format: 'integer', minimum: 1, maximum: 1000, default: 100 })),
  }),
  getRolesHeaders: t.Object({
    authorization: t.String({
      example: 'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
    }),
    'revolut-api-timestamp': t.Optional(t.String({ example: '1783616701644' })),
    'revolut-api-signature': t.Optional(
      t.String({
        example:
          'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
      }),
    ),
  }),
  getRolesResponse200: t.Array(RoleSchema),
} as const

export type RolesModel = { [k in keyof typeof RolesModel]: UnwrapSchema<(typeof RolesModel)[k]> }
