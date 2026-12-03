import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const TagsResourcearnModel = {
  ListTagsForResourceQuery: t.Object({ resourceArn: t.String({ minLength: 1, maxLength: 1011 }) }),
  ListTagsForResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  TagResourceQuery: t.Object({ resourceArn: t.String({ minLength: 1, maxLength: 1011 }) }),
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
    Tags: t.Array(TagSchema, {
      minItems: 0,
      maxItems: 200,
      description:
        'The tag to attach to the specified resource. Tags are metadata that you can use to manage a resource.',
    }),
  }),
} as const

export type TagsResourcearnModel = {
  [k in keyof typeof TagsResourcearnModel]: UnwrapSchema<(typeof TagsResourcearnModel)[k]>
}
