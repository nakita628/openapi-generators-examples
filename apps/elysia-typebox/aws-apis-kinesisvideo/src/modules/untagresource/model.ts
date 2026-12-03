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
      pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
      minLength: 1,
      maxLength: 1024,
      description:
        'The Amazon Resource Name (ARN) of the signaling channel from which you want to remove tags.',
    }),
    TagKeyList: t.Array(TagKeySchema, {
      minItems: 1,
      maxItems: 50,
      description: 'A list of the keys of the tags that you want to remove.',
    }),
  }),
} as const

export type UntagresourceModel = {
  [k in keyof typeof UntagresourceModel]: UnwrapSchema<(typeof UntagresourceModel)[k]>
}
