import { t, type UnwrapSchema } from 'elysia'

export const ActionEnableaddresstransferModel = {
  GET_EnableAddressTransferQuery: t.Object({
    AllocationId: t.String(),
    TransferAccountId: t.String(),
    DryRun: t.Optional(t.Boolean()),
    Action: t.Literal('EnableAddressTransfer'),
    Version: t.Literal('2016-11-15'),
  }),
  GET_EnableAddressTransferHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_EnableAddressTransferQuery: t.Object({
    Action: t.Literal('EnableAddressTransfer'),
    Version: t.Literal('2016-11-15'),
  }),
  POST_EnableAddressTransferHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionEnableaddresstransferModel = {
  [k in keyof typeof ActionEnableaddresstransferModel]: UnwrapSchema<
    (typeof ActionEnableaddresstransferModel)[k]
  >
}
