import { t, type UnwrapSchema } from 'elysia'

export const BridgeDownloadFileModel = {
  BridgeDownloadQuery: t.Object({ whitelabel: t.Optional(t.Boolean({ default: false })) }),
} as const

export type BridgeDownloadFileModel = {
  [k in keyof typeof BridgeDownloadFileModel]: UnwrapSchema<(typeof BridgeDownloadFileModel)[k]>
}
