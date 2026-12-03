import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetAmazonssmPutcomplianceitemsModel = {
  PutComplianceItemsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('AmazonSSM.PutComplianceItems'),
  }),
} as const

export type XAmzTargetAmazonssmPutcomplianceitemsModel = {
  [k in keyof typeof XAmzTargetAmazonssmPutcomplianceitemsModel]: UnwrapSchema<
    (typeof XAmzTargetAmazonssmPutcomplianceitemsModel)[k]
  >
}
