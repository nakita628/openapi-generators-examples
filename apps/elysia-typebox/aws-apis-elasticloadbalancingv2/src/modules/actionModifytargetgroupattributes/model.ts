import { t, type UnwrapSchema } from 'elysia'
import { TargetGroupAttributeSchema } from '../../components/schemas'

export const ActionModifytargetgroupattributesModel = {
  GET_ModifyTargetGroupAttributesQuery: t.Object({
    TargetGroupArn: t.String(),
    Attributes: t.Array(TargetGroupAttributeSchema),
    Action: t.Literal('ModifyTargetGroupAttributes'),
    Version: t.Literal('2015-12-01'),
  }),
  GET_ModifyTargetGroupAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_ModifyTargetGroupAttributesQuery: t.Object({
    Action: t.Literal('ModifyTargetGroupAttributes'),
    Version: t.Literal('2015-12-01'),
  }),
  POST_ModifyTargetGroupAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionModifytargetgroupattributesModel = {
  [k in keyof typeof ActionModifytargetgroupattributesModel]: UnwrapSchema<
    (typeof ActionModifytargetgroupattributesModel)[k]
  >
}
