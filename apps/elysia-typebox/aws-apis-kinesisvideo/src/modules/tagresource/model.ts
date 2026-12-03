import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const TagresourceModel = {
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
      pattern: 'arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+/[a-zA-Z0-9_.-]+/[0-9]+',
      minLength: 1,
      maxLength: 1024,
      description:
        'The Amazon Resource Name (ARN) of the signaling channel to which you want to add tags.',
    }),
    Tags: t.Array(TagSchema, {
      minItems: 1,
      maxItems: 50,
      description:
        'A list of tags to associate with the specified signaling channel. Each tag is a key-value pair.',
    }),
  }),
} as const

export type TagresourceModel = {
  [k in keyof typeof TagresourceModel]: UnwrapSchema<(typeof TagresourceModel)[k]>
}
