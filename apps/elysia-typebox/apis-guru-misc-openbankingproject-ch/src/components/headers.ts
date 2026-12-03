import { t } from 'elysia'

export const ASPSPMultipleConsentSupportHeaderSchema = t.Boolean()

export const ASPSPNotificationContentHeaderSchema = t.String()

export const ASPSPNotificationSupportHeaderSchema = t.Boolean()

export const ASPSPSCAApproachHeaderSchema = t.UnionEnum(['EMBEDDED', 'DECOUPLED', 'REDIRECT'], {
  example: 'EMBEDDED',
  default: undefined,
})

export const LocationHeaderSchema = t.String()

export const XRequestIDHeaderSchema = t.String()
