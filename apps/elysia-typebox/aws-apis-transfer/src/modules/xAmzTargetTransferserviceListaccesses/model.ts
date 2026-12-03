import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTransferserviceListaccessesModel = {
  ListAccessesQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListAccessesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('TransferService.ListAccesses'),
  }),
} as const

export type XAmzTargetTransferserviceListaccessesModel = {
  [k in keyof typeof XAmzTargetTransferserviceListaccessesModel]: UnwrapSchema<
    (typeof XAmzTargetTransferserviceListaccessesModel)[k]
  >
}
