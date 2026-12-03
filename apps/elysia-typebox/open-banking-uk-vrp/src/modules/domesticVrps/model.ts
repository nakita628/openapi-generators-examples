import { t, type UnwrapSchema } from 'elysia'

export const DomesticVrpsModel = {
  domesticVrpPostHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(
      t.String({
        pattern:
          '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
      }),
    ),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    authorization: t.String(),
    'x-jws-signature': t.String(),
    'x-customer-user-agent': t.Optional(t.String()),
    'x-idempotency-key': t.String({ pattern: '^(?!\\s)(.*)(\\S)$', maxLength: 40 }),
    'payload-version': t.Optional(t.String({ example: '3.1.11' })),
    'x-client-id': t.Optional(t.String()),
  }),
  domesticVrpGetParams: t.Object({ DomesticVRPId: t.String() }),
  domesticVrpGetHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(
      t.String({
        pattern:
          '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
      }),
    ),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    authorization: t.String(),
    'x-customer-user-agent': t.Optional(t.String()),
    'x-client-id': t.Optional(t.String()),
  }),
  domesticVrpPaymentDetailsGetParams: t.Object({ DomesticVRPId: t.String() }),
  domesticVrpPaymentDetailsGetHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(
      t.String({
        pattern:
          '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
      }),
    ),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    authorization: t.String(),
    'x-customer-user-agent': t.Optional(t.String()),
    'x-client-id': t.Optional(t.String()),
  }),
} as const

export type DomesticVrpsModel = {
  [k in keyof typeof DomesticVrpsModel]: UnwrapSchema<(typeof DomesticVrpsModel)[k]>
}
