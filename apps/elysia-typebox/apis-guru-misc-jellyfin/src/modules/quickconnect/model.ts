import { t, type UnwrapSchema } from 'elysia'

export const QuickconnectModel = {
  AuthorizeQuery: t.Object({ code: t.String({ description: 'Quick connect code to authorize.' }) }),
  AuthorizeResponse200: t.Boolean(),
  AvailableQuery: t.Object({
    status: t.Optional(
      t.UnionEnum(['Unavailable', 'Available', 'Active'], {
        description: 'Quick connect state.',
        default: undefined,
      }),
    ),
  }),
  ConnectQuery: t.Object({
    secret: t.String({ description: 'Secret previously returned from the Initiate endpoint.' }),
  }),
  DeauthorizeResponse200: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
} as const

export type QuickconnectModel = {
  [k in keyof typeof QuickconnectModel]: UnwrapSchema<(typeof QuickconnectModel)[k]>
}
