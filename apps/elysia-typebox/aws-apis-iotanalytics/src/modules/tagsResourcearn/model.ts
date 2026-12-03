import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const TagsResourcearnModel = {
  ListTagsForResourceQuery: t.Object({ resourceArn: t.String({ minLength: 20, maxLength: 2048 }) }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceQuery: t.Object({ resourceArn: t.String({ minLength: 20, maxLength: 2048 }) }),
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
    tags: t.Array(TagSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'The new or modified tags for the resource.',
    }),
  }),
} as const

export type TagsResourcearnModel = {
  [k in keyof typeof TagsResourcearnModel]: UnwrapSchema<(typeof TagsResourcearnModel)[k]>
}
