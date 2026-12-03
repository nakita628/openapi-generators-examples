import { t, type UnwrapSchema } from 'elysia'
import { TagValueSchema } from '../../components/schemas'

export const TagresourceModel = {
  TagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceBody: t.Object({
    Arn: t.String({
      pattern:
        '^arn:aws[^:\\s]*:codestar-notifications:[^:\\s]+:\\d{12}:notificationrule\\/(.*\\S)?$',
      description: 'The Amazon Resource Name (ARN) of the notification rule to tag.',
    }),
    Tags: t.Record(t.String(), TagValueSchema, {
      description:
        'The list of tags to associate with the resource. Tag key names cannot start with "<code>aws</code>".',
    }),
  }),
} as const

export type TagresourceModel = {
  [k in keyof typeof TagresourceModel]: UnwrapSchema<(typeof TagresourceModel)[k]>
}
