import { t, type UnwrapSchema } from 'elysia'
import { TagKeySchema } from '../../components/schemas'

export const UntagresourceModel = {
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
    ResourceArn: t.String({
      pattern:
        '^arn:[\\w+=/,.@-]+:aws-marketplace:[\\w+=/,.@-]*:[0-9]+:[\\w+=,.@-]+(/[\\w+=,.@-]+)*$',
      minLength: 1,
      maxLength: 255,
      description:
        'Required. The Amazon Resource Name (ARN) associated with the resource you want to remove the tag from.',
    }),
    TagKeys: t.Array(TagKeySchema, {
      minItems: 1,
      maxItems: 200,
      description:
        'Required. A list of key names of tags to be removed. Number of strings allowed: 0-256.',
    }),
  }),
} as const

export type UntagresourceModel = {
  [k in keyof typeof UntagresourceModel]: UnwrapSchema<(typeof UntagresourceModel)[k]>
}
