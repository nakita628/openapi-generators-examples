import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyidentityidformatModel = {
  GET_ModifyIdentityIdFormatQuery: t.Object({
    PrincipalArn: t.String(),
    Resource: t.String(),
    UseLongIds: t.Boolean(),
    Action: t.Literal('ModifyIdentityIdFormat'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyIdentityIdFormatHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyIdentityIdFormatQuery: t.Object({
    Action: t.Literal('ModifyIdentityIdFormat'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyIdentityIdFormatHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyidentityidformatModel = {
  [k in keyof typeof ActionModifyidentityidformatModel]: UnwrapSchema<
    (typeof ActionModifyidentityidformatModel)[k]
  >
}
