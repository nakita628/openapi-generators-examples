import { t, type UnwrapSchema } from 'elysia'

export const BinListDownloadModel = {
  BINListDownloadQuery: t.Object({
    'include-iso3': t.Optional(t.Boolean({ default: false })),
    'include-8digit': t.Optional(t.Boolean({ default: false })),
  }),
  BINListDownloadResponse200: t.File({ default: '' }),
} as const

export type BinListDownloadModel = {
  [k in keyof typeof BinListDownloadModel]: UnwrapSchema<(typeof BinListDownloadModel)[k]>
}
