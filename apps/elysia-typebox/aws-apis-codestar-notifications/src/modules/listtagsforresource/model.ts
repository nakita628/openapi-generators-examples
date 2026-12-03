import { t, type UnwrapSchema } from 'elysia'

export const ListtagsforresourceModel = {
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListTagsForResourceBody: t.Object({
    Arn: t.String({
      pattern:
        '^arn:aws[^:\\s]*:codestar-notifications:[^:\\s]+:\\d{12}:notificationrule\\/(.*\\S)?$',
      description: 'The Amazon Resource Name (ARN) for the notification rule.',
    }),
  }),
} as const

export type ListtagsforresourceModel = {
  [k in keyof typeof ListtagsforresourceModel]: UnwrapSchema<(typeof ListtagsforresourceModel)[k]>
}
