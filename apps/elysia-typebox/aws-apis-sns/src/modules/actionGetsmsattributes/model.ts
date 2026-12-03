import { t, type UnwrapSchema } from 'elysia'

export const ActionGetsmsattributesModel = {
  GET_GetSMSAttributesQuery: t.Object({
    attributes: t.Optional(t.Array(t.String())),
    Action: t.Literal('GetSMSAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_GetSMSAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_GetSMSAttributesQuery: t.Object({
    Action: t.Literal('GetSMSAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_GetSMSAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionGetsmsattributesModel = {
  [k in keyof typeof ActionGetsmsattributesModel]: UnwrapSchema<
    (typeof ActionGetsmsattributesModel)[k]
  >
}
