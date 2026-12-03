import { t, type UnwrapSchema } from 'elysia'

export const ActionModifyidformatModel = {
  GET_ModifyIdFormatQuery: t.Object({
    Resource: t.String(),
    UseLongIds: t.Boolean(),
    Action: t.Literal('ModifyIdFormat'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_ModifyIdFormatHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyIdFormatQuery: t.Object({
    Action: t.Literal('ModifyIdFormat'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_ModifyIdFormatHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifyidformatModel = {
  [k in keyof typeof ActionModifyidformatModel]: UnwrapSchema<(typeof ActionModifyidformatModel)[k]>
}
