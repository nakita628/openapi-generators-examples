import { t, type UnwrapSchema } from 'elysia'

export const TagsResourcearnTagkeysModel = {
  UntagResourceQuery: t.Object({
    resourceArn: t.String({ minLength: 1, maxLength: 1011 }),
    tagKeys: t.Array(t.String({ minLength: 1, maxLength: 128 }), { minItems: 0, maxItems: 200 }),
  }),
  UntagResourceHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type TagsResourcearnTagkeysModel = {
  [k in keyof typeof TagsResourcearnTagkeysModel]: UnwrapSchema<
    (typeof TagsResourcearnTagkeysModel)[k]
  >
}
