import { t, type UnwrapSchema } from 'elysia'
import { TagSpecificationSchema } from '../../components/schemas'

export const ActionCreaterestoreimagetaskModel = {
  GET_CreateRestoreImageTaskQuery: t.Object({
    Bucket: t.String(),
    ObjectKey: t.String(),
    Name: t.Optional(t.String()),
    TagSpecification: t.Optional(t.Array(t.Intersect([TagSpecificationSchema, t.Unknown()]))),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('CreateRestoreImageTask'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_CreateRestoreImageTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_CreateRestoreImageTaskQuery: t.Object({
    Action: t.Literal('CreateRestoreImageTask'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_CreateRestoreImageTaskHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionCreaterestoreimagetaskModel = {
  [k in keyof typeof ActionCreaterestoreimagetaskModel]: UnwrapSchema<
    (typeof ActionCreaterestoreimagetaskModel)[k]
  >
}
