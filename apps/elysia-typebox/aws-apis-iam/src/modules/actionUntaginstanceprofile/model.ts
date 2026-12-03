import { t, type UnwrapSchema } from 'elysia'

export const ActionUntaginstanceprofileModel = {
  GET_UntagInstanceProfileQuery: t.Object({
    InstanceProfileName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    TagKeys: t.Array(
      t.String({ pattern: '[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+', minLength: 1, maxLength: 128 }),
      { maxItems: 50 },
    ),
    Action: t.Literal('UntagInstanceProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_UntagInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_UntagInstanceProfileQuery: t.Object({
    Action: t.Literal('UntagInstanceProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_UntagInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionUntaginstanceprofileModel = {
  [k in keyof typeof ActionUntaginstanceprofileModel]: UnwrapSchema<
    (typeof ActionUntaginstanceprofileModel)[k]
  >
}
