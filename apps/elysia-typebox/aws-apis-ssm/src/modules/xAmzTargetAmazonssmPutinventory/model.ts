import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonssmPutinventoryModel = {
  PutInventoryHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonSSM.PutInventory'),
  }),
} as const

export type XAmzTargetAmazonssmPutinventoryModel = {
  [k in keyof typeof XAmzTargetAmazonssmPutinventoryModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonssmPutinventoryModel)[k]
  >
}
