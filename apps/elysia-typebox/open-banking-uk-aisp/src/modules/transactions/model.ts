import { t, type UnwrapSchema } from 'elysia'

export const TransactionsModel = {
  GetTransactionsQuery: t.Object({
    fromBookingDateTime: t.Optional(t.Date({ example: '2026-01-01T00:00:00' })),
    toBookingDateTime: t.Optional(t.Date({ example: '2026-12-31T23:59:59' })),
  }),
  GetTransactionsHeaders: t.Object({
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

export type TransactionsModel = {
  [k in keyof typeof TransactionsModel]: UnwrapSchema<(typeof TransactionsModel)[k]>
}
