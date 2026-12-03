import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetMediastore20170901DeletecontainerpolicyModel = {
  DeleteContainerPolicyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('MediaStore_20170901.DeleteContainerPolicy'),
  }),
} as const

export type XAmzTargetMediastore20170901DeletecontainerpolicyModel = {
  [k in keyof typeof XAmzTargetMediastore20170901DeletecontainerpolicyModel]: UnwrapSchema<
    (typeof XAmzTargetMediastore20170901DeletecontainerpolicyModel)[k]
  >
}
