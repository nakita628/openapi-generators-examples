import { t, type UnwrapSchema } from 'elysia'

export const ActionDisableaddresstransferModel = {
  GET_DisableAddressTransferQuery: t.Object({
    AllocationId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('DisableAddressTransfer'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_DisableAddressTransferHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_DisableAddressTransferQuery: t.Object({
    Action: t.Literal('DisableAddressTransfer'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_DisableAddressTransferHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionDisableaddresstransferModel = {
  [k in keyof typeof ActionDisableaddresstransferModel]: UnwrapSchema<
    (typeof ActionDisableaddresstransferModel)[k]
  >
}
