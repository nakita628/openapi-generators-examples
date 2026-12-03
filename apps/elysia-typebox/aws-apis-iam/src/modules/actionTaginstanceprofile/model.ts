import { t, type UnwrapSchema } from 'elysia'
import { TagSchema } from '../../components/schemas'

export const ActionTaginstanceprofileModel = {
  GET_TagInstanceProfileQuery: t.Object({
    InstanceProfileName: t.String({ pattern: '[\\w+=,.@-]+', minLength: 1, maxLength: 128 }),
    Tags: t.Array(TagSchema, { maxItems: 50 }),
    Action: t.Literal('TagInstanceProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  GET_TagInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_TagInstanceProfileQuery: t.Object({
    Action: t.Literal('TagInstanceProfile'),
    Version: t.Literal('2010-05-08'),
  }),
  POST_TagInstanceProfileHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionTaginstanceprofileModel = {
  [k in keyof typeof ActionTaginstanceprofileModel]: UnwrapSchema<
    (typeof ActionTaginstanceprofileModel)[k]
  >
}
