import { t } from 'elysia'

export const ConsentIdParamsSchema = t.String()

export const DomesticPaymentIdParamsSchema = t.String()

export const DomesticScheduledPaymentIdParamsSchema = t.String()

export const DomesticStandingOrderIdParamsSchema = t.String()

export const FilePaymentIdParamsSchema = t.String()

export const InternationalPaymentIdParamsSchema = t.String()

export const InternationalScheduledPaymentIdParamsSchema = t.String()

export const InternationalStandingOrderPaymentIdParamsSchema = t.String()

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
