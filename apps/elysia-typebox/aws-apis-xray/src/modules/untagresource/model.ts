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
    ResourceARN: t.String({
      minLength: 1,
      maxLength: 1011,
      description: 'The Amazon Resource Number (ARN) of an X-Ray group or sampling rule.',
    }),
    TagKeys: t.Array(TagKeySchema, {
      minItems: 0,
      maxItems: 200,
      description:
        'Keys for one or more tags that you want to remove from an X-Ray group or sampling rule.',
    }),
  }),
} as const

export type UntagresourceModel = {
  [k in keyof typeof UntagresourceModel]: UnwrapSchema<(typeof UntagresourceModel)[k]>
}
