import { t, type UnwrapSchema } from 'elysia'
import { StringSchema } from '../../components/schemas'

export const ActionSetsmsattributesModel = {
  GET_SetSMSAttributesQuery: t.Object({
    attributes: t.Record(t.String(), StringSchema),
    Action: t.Literal('SetSMSAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  GET_SetSMSAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_SetSMSAttributesQuery: t.Object({
    Action: t.Literal('SetSMSAttributes'),
    Version: t.Literal('2010-03-31'),
  }),
  POST_SetSMSAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionSetsmsattributesModel = {
  [k in keyof typeof ActionSetsmsattributesModel]: UnwrapSchema<
    (typeof ActionSetsmsattributesModel)[k]
  >
}
