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
    ResourceArn: t.String({
      pattern:
        '^arn:[\\w+=/,.@-]+:aws-marketplace:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=,.@-]+)*$',
      minLength: 1,
      maxLength: 255,
      description:
        'Required. The Amazon Resource Name (ARN) associated with the resource you want to list tags on.',
    }),
  }),
} as const

export type ListtagsforresourceModel = {
  [k in keyof typeof ListtagsforresourceModel]: UnwrapSchema<(typeof ListtagsforresourceModel)[k]>
}
