import { t, type UnwrapSchema } from 'elysia'

export const ActionResetaddressattributeModel = {
  GET_ResetAddressAttributeQuery: t.Object({
    AllocationId: t.String(),
    Attribute: t.Literal('domain-name'),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('ResetAddressAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ResetAddressAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ResetAddressAttributeQuery: t.Object({
    Action: t.Literal('ResetAddressAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ResetAddressAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionResetaddressattributeModel = {
  [k in keyof typeof ActionResetaddressattributeModel]: UnwrapSchema<
    (typeof ActionResetaddressattributeModel)[k]
  >
}
