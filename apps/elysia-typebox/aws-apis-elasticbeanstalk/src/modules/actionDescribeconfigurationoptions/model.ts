import { t, type UnwrapSchema } from 'elysia'
import { OptionSpecificationSchema } from '../../components/schemas'

export const ActionDescribeconfigurationoptionsModel = {
  GET_DescribeConfigurationOptionsQuery: t.Object({
    ApplicationName: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    TemplateName: t.Optional(t.String({ minLength: 1, maxLength: 100 })),
    EnvironmentName: t.Optional(t.String({ minLength: 4, maxLength: 40 })),
    SolutionStackName: t.Optional(t.String()),
    PlatformArn: t.Optional(t.String()),
    Options: t.Optional(t.Array(OptionSpecificationSchema)),
    Action: t.Literal('DescribeConfigurationOptions'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_DescribeConfigurationOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DescribeConfigurationOptionsQuery: t.Object({
    Action: t.Literal('DescribeConfigurationOptions'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_DescribeConfigurationOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDescribeconfigurationoptionsModel = {
  [k in keyof typeof ActionDescribeconfigurationoptionsModel]: UnwrapSchema<
    (typeof ActionDescribeconfigurationoptionsModel)[k]
  >
}
