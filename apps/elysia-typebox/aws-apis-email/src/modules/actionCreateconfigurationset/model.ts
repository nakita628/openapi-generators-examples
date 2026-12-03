import { t, type UnwrapSchema } from 'elysia'
import { ConfigurationSetNameSchema } from '../../components/schemas'

export const ActionCreateconfigurationsetModel = {
  GET_CreateConfigurationSetQuery: t.Object({
    ConfigurationSet: t.ObjectString(
      { Name: t.Intersect([ConfigurationSetNameSchema, t.Unknown()]) },
      {
        description:
          '<p>The name of the configuration set.</p> <p>Configuration sets let you create groups of rules that you can apply to the emails you send using Amazon SES. For more information about using configuration sets, see <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/using-configuration-sets.html">Using Amazon SES Configuration Sets</a> in the <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/">Amazon SES Developer Guide</a>.</p>',
      },
    ),
    Action: t.Literal('CreateConfigurationSet'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_CreateConfigurationSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateConfigurationSetQuery: t.Object({
    Action: t.Literal('CreateConfigurationSet'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_CreateConfigurationSetHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreateconfigurationsetModel = {
  [k in keyof typeof ActionCreateconfigurationsetModel]: UnwrapSchema<
    (typeof ActionCreateconfigurationsetModel)[k]
  >
}
