import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema } from '../../components/schemas'

export const UserPaymentServiceProviderModel = {
  READ_UserPaymentServiceProviderParams: t.Object({
    itemId: t.Integer({ maximum: 9007199254740991 }),
  }),
  READ_UserPaymentServiceProviderHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  READ_UserPaymentServiceProviderResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
} as const

export type UserPaymentServiceProviderModel = {
  [k in keyof typeof UserPaymentServiceProviderModel]: UnwrapSchema<
    (typeof UserPaymentServiceProviderModel)[k]
  >
}
