import { t, type UnwrapSchema } from 'elysia'
import { TagKeySchema } from '../../components/schemas'

export const UntagModel = {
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
    resourceArn: t.String({ description: 'The ARN of the resource.' }),
    tagKeys: t.Array(TagKeySchema, {
      description: 'A list of the keys of the tags to be removed from the resource.',
    }),
  }),
} as const

export type UntagModel = { [k in keyof typeof UntagModel]: UnwrapSchema<(typeof UntagModel)[k]> }
