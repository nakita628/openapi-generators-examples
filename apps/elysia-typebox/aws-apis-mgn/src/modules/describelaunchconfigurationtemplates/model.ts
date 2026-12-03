import { t, type UnwrapSchema } from 'elysia'
import { LaunchConfigurationTemplateIDSchema } from '../../components/schemas'

export const DescribelaunchconfigurationtemplatesModel = {
  DescribeLaunchConfigurationTemplatesQuery: t.Object({
    maxResults: t.Optional(t.String()),
    nextToken: t.Optional(t.String()),
  }),
  DescribeLaunchConfigurationTemplatesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  DescribeLaunchConfigurationTemplatesBody: t.Object({
    launchConfigurationTemplateIDs: t.Optional(
      t.Array(LaunchConfigurationTemplateIDSchema, {
        minItems: 0,
        maxItems: 200,
        description:
          'Request to filter Launch Configuration Templates list by Launch Configuration Template ID.',
      }),
    ),
    maxResults: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 1000,
        description: 'Maximum results to be returned in DescribeLaunchConfigurationTemplates.',
      }),
    ),
    nextToken: t.Optional(
      t.String({
        minLength: 0,
        maxLength: 2048,
        description: 'Next pagination token returned from DescribeLaunchConfigurationTemplates.',
      }),
    ),
  }),
} as const

export type DescribelaunchconfigurationtemplatesModel = {
  [k in keyof typeof DescribelaunchconfigurationtemplatesModel]: UnwrapSchema<
    (typeof DescribelaunchconfigurationtemplatesModel)[k]
  >
}
