import { t, type UnwrapSchema } from 'elysia'
import { TagKeySchema } from '../../components/schemas'

export const TagsOperationUntagResourceModel = {
  UntagResourceQuery: t.Object({ operation: t.Literal('untag-resource') }),
  UntagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UntagResourceBody: t.Object({
    ResourceARN: t.String({
      pattern: '^arn[\\/\\:\\-\\_\\.a-zA-Z0-9]+$',
      minLength: 1,
      maxLength: 1024,
      description: 'The resource ARN.',
    }),
    TagKeys: t.Array(TagKeySchema, { minItems: 1, maxItems: 50, description: 'The tag keys.' }),
  }),
} as const

export type TagsOperationUntagResourceModel = {
  [k in keyof typeof TagsOperationUntagResourceModel]: UnwrapSchema<
    (typeof TagsOperationUntagResourceModel)[k]
  >
}
