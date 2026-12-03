import { t, type UnwrapSchema } from 'elysia'

export const ActionDescribeconfigurationsetModel = {
  GET_DescribeConfigurationSetQuery: t.Object({
    ConfigurationSetName: t.String(),
    ConfigurationSetAttributeNames: t.Optional(
      t.Array(
        t.UnionEnum(
          ['eventDestinations', 'trackingOptions', 'deliveryOptions', 'reputationOptions'],
          { default: undefined },
        ),
      ),
    ),
    Action: t.Literal('DescribeConfigurationSet'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribeConfigurationSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeConfigurationSetQuery: t.Object({
    Action: t.Literal('DescribeConfigurationSet'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribeConfigurationSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeconfigurationsetModel = {
  [k in keyof typeof ActionDescribeconfigurationsetModel]: UnwrapSchema<
    (typeof ActionDescribeconfigurationsetModel)[k]
  >
}
