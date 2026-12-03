import { t } from 'elysia'

export const AccountIdParamsSchema = t.String()

export const AuthorizationParamsSchema = t.String()

export const ConsentIdParamsSchema = t.String()

export const FromBookingDateTimeParamParamsSchema = t.Date()

export const FromStatementDateTimeParamParamsSchema = t.Date()

export const StatementIdParamsSchema = t.String()

export const ToBookingDateTimeParamParamsSchema = t.Date()

export const ToStatementDateTimeParamParamsSchema = t.Date()

export const XCustomerUserAgentParamsSchema = t.String()

export const XFapiAuthDateParamsSchema = t.String({
  pattern:
    '^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), \\d{2} (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) \\d{4} \\d{2}:\\d{2}:\\d{2} (GMT|UTC)$',
})

export const XFapiCustomerIpAddressParamsSchema = t.String()

export const XFapiInteractionIdParamsSchema = t.String()

export const XIdempotencyKeyParamsSchema = t.String({
  pattern: '^(?!\\s)(.*)(\\S)$',
  maxLength: 40,
})

export const XJwsSignatureParamsSchema = t.String()
