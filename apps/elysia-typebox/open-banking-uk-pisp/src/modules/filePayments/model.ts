import { t, type UnwrapSchema } from 'elysia'

export const FilePaymentsModel = {
  CreateFilePaymentsHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(
      t.String({
        pattern:
          '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
      }),
    ),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    authorization: t.String(),
    'x-idempotency-key': t.String({ pattern: '^(?!\\s)(.*)(\\S)$', maxLength: 40 }),
    'x-jws-signature': t.String(),
    'x-customer-user-agent': t.Optional(t.String()),
    'x-client-id': t.Optional(t.String()),
  }),
  GetFilePaymentsFilePaymentIdParams: t.Object({ FilePaymentId: t.String() }),
  GetFilePaymentsFilePaymentIdHeaders: t.Object({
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
  GetFilePaymentsFilePaymentIdPaymentDetailsParams: t.Object({ FilePaymentId: t.String() }),
  GetFilePaymentsFilePaymentIdPaymentDetailsHeaders: t.Object({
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
  GetFilePaymentsFilePaymentIdReportFileParams: t.Object({ FilePaymentId: t.String() }),
  GetFilePaymentsFilePaymentIdReportFileHeaders: t.Object({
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

export type FilePaymentsModel = {
  [k in keyof typeof FilePaymentsModel]: UnwrapSchema<(typeof FilePaymentsModel)[k]>
}
