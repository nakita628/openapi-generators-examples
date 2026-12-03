import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const CreatesavingsplanModel = {
  CreateSavingsPlanHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreateSavingsPlanBody: t.Object({
    savingsPlanOfferingId: t.String({ description: 'The ID of the offering.' }),
    commitment: t.String({
      description:
        'The hourly commitment, in USD. This is a value between 0.001 and 1 million. You cannot specify more than five digits after the decimal point.',
    }),
    upfrontPaymentAmount: t.Optional(
      t.String({
        description:
          'The up-front payment amount. This is a whole number between 50 and 99 percent of the total value of the Savings Plan. This parameter is supported only if the payment option is <code>Partial Upfront</code>.',
      }),
    ),
    purchaseTime: t.Optional(
      t.Date({
        description:
          'The time at which to purchase the Savings Plan, in UTC format (YYYY-MM-DDTHH:MM:SSZ).',
      }),
    ),
    clientToken: t.Optional(
      t.String({
        description:
          'Unique, case-sensitive identifier that you provide to ensure the idempotency of the request.',
      }),
    ),
    tags: t.Optional(t.Record(t.String(), TagValueSchema, { description: 'One or more tags.' })),
  }),
} as const

export type CreatesavingsplanModel = {
  [k in keyof typeof CreatesavingsplanModel]: UnwrapSchema<(typeof CreatesavingsplanModel)[k]>
}
