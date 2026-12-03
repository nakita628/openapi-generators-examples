import { t, type UnwrapSchema } from 'elysia'
import {
  BankAccountCreatePlainSchema,
  BankAccountUpdatePlainSchema,
  PayPalAccountSchema,
  PaymentCardCreatePlainSchema,
  PaymentCardUpdatePlainSchema,
  PaymentInstrument2Schema,
  PaymentInstrumentCreateTokenSchema,
  PaymentInstrumentUpdateTokenSchema,
} from '../../components/schemas'

export const PaymentInstrumentsModel = {
  GetPaymentInstrumentCollectionQuery: t.Object({
    filter: t.Optional(t.String()),
    sort: t.Optional(t.Array(t.String())),
    limit: t.Optional(t.Integer({ minimum: 0, maximum: 1000 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    q: t.Optional(t.String()),
    expand: t.Optional(t.String()),
  }),
  GetPaymentInstrumentCollectionHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  GetPaymentInstrumentCollectionResponse200: t.Array(PaymentInstrument2Schema),
  PostPaymentInstrumentHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PostPaymentInstrumentBody: t.Union([
    PaymentInstrumentCreateTokenSchema,
    PaymentCardCreatePlainSchema,
    BankAccountCreatePlainSchema,
    PayPalAccountSchema,
  ]),
  GetPaymentInstrumentParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  GetPaymentInstrumentHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PatchPaymentInstrumentParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  PatchPaymentInstrumentHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
  PatchPaymentInstrumentBody: t.Union([
    PaymentInstrumentUpdateTokenSchema,
    PaymentCardUpdatePlainSchema,
    BankAccountUpdatePlainSchema,
  ]),
  PostPaymentInstrumentDeactivationParams: t.Object({
    id: t.String({ pattern: '^[@~\\-\\.\\w]+$', maxLength: 50 }),
  }),
  PostPaymentInstrumentDeactivationHeaders: t.Object({
    'organization-id': t.Optional(
      t.String({
        maxLength: 50,
        example: '4f6cf35x-2c4y-483z-a0a9-158621f77a21',
        description: 'The resource ID. Defaults to UUID v4.',
      }),
    ),
  }),
} as const

export type PaymentInstrumentsModel = {
  [k in keyof typeof PaymentInstrumentsModel]: UnwrapSchema<(typeof PaymentInstrumentsModel)[k]>
}
