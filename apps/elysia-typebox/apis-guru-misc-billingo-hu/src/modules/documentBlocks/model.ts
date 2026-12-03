import { t, type UnwrapSchema } from 'elysia'

export const DocumentBlocksModel = {
  ListDocumentBlockQuery: t.Object({
    page: t.Optional(t.Integer({ maximum: 9007199254740991, default: '1' })),
    per_page: t.Optional(t.Integer({ minimum: 1, maximum: 100, default: 25 })),
  }),
} as const

export type DocumentBlocksModel = {
  [k in keyof typeof DocumentBlocksModel]: UnwrapSchema<(typeof DocumentBlocksModel)[k]>
}
