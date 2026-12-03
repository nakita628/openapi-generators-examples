import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeterminationpolicytypesModel = {
  GET_DescribeTerminationPolicyTypesQuery: t.Object({
    Action: t.Literal('DescribeTerminationPolicyTypes'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DescribeTerminationPolicyTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeTerminationPolicyTypesQuery: t.Object({
    Action: t.Literal('DescribeTerminationPolicyTypes'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DescribeTerminationPolicyTypesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeterminationpolicytypesModel = {
  [k in keyof typeof ActionDescribeterminationpolicytypesModel]: UnwrapSchema<
    (typeof ActionDescribeterminationpolicytypesModel)[k]
  >
}
