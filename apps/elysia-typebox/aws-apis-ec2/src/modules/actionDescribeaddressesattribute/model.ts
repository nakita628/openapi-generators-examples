import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeaddressesattributeModel = {
  GET_DescribeAddressesAttributeQuery: t.Object({
    AllocationId: t.Optional(t.Array(t.String())),
    Attribute: t.Optional(t.Literal('domain-name')),
    NextToken: t.Optional(t.String()),
    MaxResults: t.Optional(t.Integer({ minimum: 1, maximum: 1000 })),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DescribeAddressesAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DescribeAddressesAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeAddressesAttributeQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
    Action: t.Literal('DescribeAddressesAttribute'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DescribeAddressesAttributeHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeaddressesattributeModel = {
  [k in keyof typeof ActionDescribeaddressesattributeModel]: UnwrapSchema<
    (typeof ActionDescribeaddressesattributeModel)[k]
  >
}
