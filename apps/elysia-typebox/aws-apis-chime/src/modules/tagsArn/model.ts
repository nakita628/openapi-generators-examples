import { t, type UnwrapSchema } from 'elysia'

export const TagsArnModel = {
  ListTagsForResourceQuery: t.Object({
    arn: t.String({ pattern: '^arn[\\/\\:\\-\\_\\.a-zA-Z0-9]+$', minLength: 1, maxLength: 1024 }),
  }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type TagsArnModel = {
  [k in keyof typeof TagsArnModel]: UnwrapSchema<(typeof TagsArnModel)[k]>
}
