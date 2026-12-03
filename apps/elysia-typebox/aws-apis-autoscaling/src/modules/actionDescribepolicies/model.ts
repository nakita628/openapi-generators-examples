import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribepoliciesModel = {
  GET_DescribePoliciesQuery: t.Object({
    AutoScalingGroupName: t.Optional(t.String({ minLength: 1, maxLength: 255 })),
    PolicyNames: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 1600 }))),
    PolicyTypes: t.Optional(t.Array(t.String({ minLength: 1, maxLength: 64 }))),
    NextToken: t.Optional(t.String()),
    MaxRecords: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    Action: t.Literal('DescribePolicies'),
    Version: t.Literal('2011-01-01'),
  }),
  GET_DescribePoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribePoliciesQuery: t.Object({
    MaxRecords: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribePolicies'),
    Version: t.Literal('2011-01-01'),
  }),
  POST_DescribePoliciesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribepoliciesModel = {
  [k in keyof typeof ActionDescribepoliciesModel]: UnwrapSchema<
    (typeof ActionDescribepoliciesModel)[k]
  >
}
