import { t } from 'elysia'

export const FromBookingDateTimeParamParamsSchema = t.Date({ example: '2026-01-01T00:00:00' })

export const ToBookingDateTimeParamParamsSchema = t.Date({ example: '2026-12-31T23:59:59' })

export const FromStatementDateTimeParamParamsSchema = t.Date({ example: '2026-01-01T00:00:00' })

export const ToStatementDateTimeParamParamsSchema = t.Date({ example: '2026-12-31T23:59:59' })

export const ConsentIdParamsSchema = t.String()

export const AccountIdParamsSchema = t.String()

export const StatementIdParamsSchema = t.String()

export const AuthorizationParamsSchema = t.String()

export const XCustomerUserAgentParamsSchema = t.String()

export const XFapiCustomerIpAddressParamsSchema = t.String()

export const XFapiAuthDateParamsSchema = t.String({
  pattern:
    '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
})

export const XFapiInteractionIdParamsSchema = t.String()

export const XIdempotencyKeyParamsSchema = t.String({
  pattern: '^(?!\\s)(.*)(\\S)$',
  maxLength: 40,
})

export const XJwsSignatureParamsSchema = t.String()

export const XClientIdParamsSchema = t.String()
