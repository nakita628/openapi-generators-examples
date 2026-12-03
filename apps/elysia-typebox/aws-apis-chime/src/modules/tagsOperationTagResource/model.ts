import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const TagsOperationTagResourceModel = {
  TagResourceQuery: t.Object({ operation: t.Literal('tag-resource') }),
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
    ResourceARN: t.String({
      pattern: '^arn[\\/\\:\\-\\_\\.a-zA-Z0-9]+$',
      minLength: 1,
      maxLength: 1024,
      description: 'The resource ARN.',
    }),
    Tags: t.Array(TagSchema, {
      minItems: 1,
      maxItems: 50,
      description: 'The tag key-value pairs.',
    }),
  }),
} as const

export type TagsOperationTagResourceModel = {
  [k in keyof typeof TagsOperationTagResourceModel]: UnwrapSchema<
    (typeof TagsOperationTagResourceModel)[k]
  >
}
