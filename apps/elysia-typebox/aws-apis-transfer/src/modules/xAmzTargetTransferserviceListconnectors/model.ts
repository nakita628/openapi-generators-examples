import { t, type UnwrapSchema } from 'elysia'

export const XAmzTargetTransferserviceListconnectorsModel = {
  ListConnectorsQuery: t.Object({
    MaxResults: t.Optional(t.String()),
    NextToken: t.Optional(t.String()),
  }),
  ListConnectorsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
    'x-amz-target': t.Literal('TransferService.ListConnectors'),
  }),
} as const

export type XAmzTargetTransferserviceListconnectorsModel = {
  [k in keyof typeof XAmzTargetTransferserviceListconnectorsModel]: UnwrapSchema<
    (typeof XAmzTargetTransferserviceListconnectorsModel)[k]
  >
}
