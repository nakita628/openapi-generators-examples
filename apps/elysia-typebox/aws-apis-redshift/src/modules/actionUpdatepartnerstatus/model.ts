import { t, type UnwrapSchema } from 'elysia'

export const ActionUpdatepartnerstatusModel = {
  GET_UpdatePartnerStatusQuery: t.Object({
    AccountId: t.String({ pattern: '^[0-9]+$', minLength: 12, maxLength: 12 }),
    ClusterIdentifier: t.String({ pattern: '^[a-zA-Z0-9\\-]+$', maxLength: 63 }),
    DatabaseName: t.String({ pattern: '^[\\p{L}_][\\p{L}\\p{N}@$#_]+$', maxLength: 127 }),
    PartnerName: t.String({ pattern: '^[a-zA-Z0-9\\-_]+$', maxLength: 255 }),
    Status: t.UnionEnum(['Active', 'Inactive', 'RuntimeFailure', 'ConnectionFailure'], {
      default: undefined,
    }),
    StatusMessage: t.Optional(t.String({ pattern: '^[\\x20-\\x7E]+$', maxLength: 262144 })),
    Action: t.Literal('UpdatePartnerStatus'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_UpdatePartnerStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UpdatePartnerStatusQuery: t.Object({
    Action: t.Literal('UpdatePartnerStatus'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_UpdatePartnerStatusHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUpdatepartnerstatusModel = {
  [k in keyof typeof ActionUpdatepartnerstatusModel]: UnwrapSchema<
    (typeof ActionUpdatepartnerstatusModel)[k]
  >
}
