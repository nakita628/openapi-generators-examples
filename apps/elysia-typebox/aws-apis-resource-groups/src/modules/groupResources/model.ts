import { t, type UnwrapSchema } from 'elysia'
import { ResourceArnSchema } from '../../components/schemas'

export const GroupResourcesModel = {
  GroupResourcesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  GroupResourcesBody: t.Object({
    Group: t.String({
      pattern:
        '(arn:aws(-[a-z]+)*:resource-groups:[a-z]{2}(-[a-z]+)+-\\d{1}:[0-9]{12}:group/)?[a-zA-Z0-9_\\.-]{1,300}',
      minLength: 1,
      maxLength: 1600,
      description: 'The name or the ARN of the resource group to add resources to.',
    }),
    ResourceArns: t.Array(ResourceArnSchema, {
      minItems: 1,
      maxItems: 10,
      description: 'The list of ARNs of the resources to be added to the group. ',
    }),
  }),
} as const

export type GroupResourcesModel = {
  [k in keyof typeof GroupResourcesModel]: UnwrapSchema<(typeof GroupResourcesModel)[k]>
}
