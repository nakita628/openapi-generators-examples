import { t, type UnwrapSchema } from 'elysia'
import { GroupConfigurationItemSchema } from '../../components/schemas'

export const PutGroupConfigurationModel = {
  PutGroupConfigurationHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutGroupConfigurationBody: t.Object({
    Group: t.Optional(
      t.String({
        pattern:
          '(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group/)?[a-zA-Z0-9_\\.-]{1,300}',
        minLength: 1,
        maxLength: 1600,
        description:
          'The name or ARN of the resource group with the configuration that you want to update.',
      }),
    ),
    Configuration: t.Optional(
      t.Array(GroupConfigurationItemSchema, {
        maxItems: 2,
        description:
          '<p>The new configuration to associate with the specified group. A configuration associates the resource group with an Amazon Web Services service and specifies how the service can interact with the resources in the group. A configuration is an array of <a>GroupConfigurationItem</a> elements.</p> <p>For information about the syntax of a service configuration, see <a href="https://docs.aws.amazon.com/ARG/latest/APIReference/about-slg.html">Service configurations for Resource Groups</a>.</p> <note> <p>A resource group can contain either a <code>Configuration</code> or a <code>ResourceQuery</code>, but not both.</p> </note>',
      }),
    ),
  }),
} as const

export type PutGroupConfigurationModel = {
  [k in keyof typeof PutGroupConfigurationModel]: UnwrapSchema<
    (typeof PutGroupConfigurationModel)[k]
  >
}
