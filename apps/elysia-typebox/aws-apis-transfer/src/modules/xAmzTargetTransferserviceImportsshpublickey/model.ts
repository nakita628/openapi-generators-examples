import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTransferserviceImportsshpublickeyModel = {
  ImportSshPublicKeyHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('TransferService.ImportSshPublicKey'),
  }),
} as const

export type XAmzTargetTransferserviceImportsshpublickeyModel = {
  [k in keyof typeof XAmzTargetTransferserviceImportsshpublickeyModel]: UnwrapSchema<
    (typeof XAmzTargetTransferserviceImportsshpublickeyModel)[k]
  >
}
