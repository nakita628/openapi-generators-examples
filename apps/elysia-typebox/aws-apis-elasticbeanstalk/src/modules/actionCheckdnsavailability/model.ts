import { t, type UnwrapSchema } from 'elysia'

export const ActionCheckdnsavailabilityModel = {
  GET_CheckDNSAvailabilityQuery: t.Object({
    CNAMEPrefix: t.String({ minLength: 4, maxLength: 63 }),
    Action: t.Literal('CheckDNSAvailability'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_CheckDNSAvailabilityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CheckDNSAvailabilityQuery: t.Object({
    Action: t.Literal('CheckDNSAvailability'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_CheckDNSAvailabilityHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCheckdnsavailabilityModel = {
  [k in keyof typeof ActionCheckdnsavailabilityModel]: UnwrapSchema<
    (typeof ActionCheckdnsavailabilityModel)[k]
  >
}
