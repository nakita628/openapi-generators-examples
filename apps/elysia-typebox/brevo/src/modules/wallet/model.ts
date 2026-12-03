import { t, type UnwrapSchema } from 'elysia'

export const WalletModel = {
  getWalletPassInstallUrlParams: t.Object({
    installationId: t.String({ format: 'uuid' }),
    contactId: t.String(),
  }),
  getWalletPassInstallUrlQuery: t.Object({ byExtId: t.Optional(t.Boolean({ default: false })) }),
  redeemWalletPassParams: t.Object({ installationId: t.String({ format: 'uuid' }) }),
} as const

export type WalletModel = { [k in keyof typeof WalletModel]: UnwrapSchema<(typeof WalletModel)[k]> }
