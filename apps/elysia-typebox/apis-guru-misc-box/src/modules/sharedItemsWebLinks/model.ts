import { t, type UnwrapSchema } from 'elysia'

export const SharedItemsWebLinksModel = {
  getSharedItemsWebLinksQuery: t.Object({ fields: t.Optional(t.Array(t.String())) }),
  getSharedItemsWebLinksHeaders: t.Object({
    'if-none-match': t.Optional(t.String()),
    boxapi: t.String(),
  }),
} as const

export type SharedItemsWebLinksModel = {
  [k in keyof typeof SharedItemsWebLinksModel]: UnwrapSchema<(typeof SharedItemsWebLinksModel)[k]>
}
