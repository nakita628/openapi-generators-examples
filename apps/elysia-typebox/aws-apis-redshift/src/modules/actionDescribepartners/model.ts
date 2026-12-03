import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribepartnersModel = {
  GET_DescribePartnersQuery: t.Object({
    AccountId: t.String({ pattern: '^[0-9]+$', minLength: 12, maxLength: 12 }),
    ClusterIdentifier: t.String({ pattern: '^[a-zA-Z0-9\\-]+$', maxLength: 63 }),
    DatabaseName: t.Optional(
      t.String({ pattern: '^[\\p{L}_][\\p{L}\\p{N}@$#_]+$', maxLength: 127 }),
    ),
    PartnerName: t.Optional(t.String({ pattern: '^[a-zA-Z0-9\\-_]+$', maxLength: 255 })),
    Action: t.Literal('DescribePartners'),
    Version: t.Literal('2012-12-01'),
  }),
  GET_DescribePartnersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribePartnersQuery: t.Object({
    Action: t.Literal('DescribePartners'),
    Version: t.Literal('2012-12-01'),
  }),
  POST_DescribePartnersHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribepartnersModel = {
  [k in keyof typeof ActionDescribepartnersModel]: UnwrapSchema<
    (typeof ActionDescribepartnersModel)[k]
  >
}
