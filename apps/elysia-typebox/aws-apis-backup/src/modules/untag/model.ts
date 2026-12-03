import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const UntagModel = {
  UntagResourceParams: t.Object({ resourceArn: t.String() }),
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
    TagKeyList: t.Array(StringSchema, {
      description: 'A list of keys to identify which key-value tags to remove from a resource.',
    }),
  }),
} as const

export type UntagModel = { [k in keyof typeof UntagModel]: UnwrapSchema<(typeof UntagModel)[k]> }
