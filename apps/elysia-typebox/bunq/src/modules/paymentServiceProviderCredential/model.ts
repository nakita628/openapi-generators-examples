import { t, type UnwrapSchema } from 'elysia'
import { ErrorSchema } from '../../components/schemas'

export const PaymentServiceProviderCredentialModel = {
  READ_PaymentServiceProviderCredentialParams: t.Object({
    itemId: t.Integer({ maximum: 9007199254740991 }),
  }),
  READ_PaymentServiceProviderCredentialHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  READ_PaymentServiceProviderCredentialResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
  CREATE_PaymentServiceProviderCredentialHeaders: t.Object({
    'cache-control': t.Optional(t.String()),
    'user-agent': t.String(),
    'x-bunq-language': t.Optional(t.String()),
    'x-bunq-region': t.Optional(t.String()),
    'x-bunq-client-request-id': t.Optional(t.String()),
    'x-bunq-geolocation': t.Optional(t.String()),
    'x-bunq-client-authentication': t.String(),
  }),
  CREATE_PaymentServiceProviderCredentialResponse400: t.Object({ Error: t.Optional(ErrorSchema) }),
} as const

export type PaymentServiceProviderCredentialModel = {
  [k in keyof typeof PaymentServiceProviderCredentialModel]: UnwrapSchema<
    (typeof PaymentServiceProviderCredentialModel)[k]
  >
}
