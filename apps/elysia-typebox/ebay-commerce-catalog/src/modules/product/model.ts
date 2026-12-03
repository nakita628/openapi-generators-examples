import { t, type UnwrapSchema } from 'elysia'

export const ProductModel = {
  getProductParams: t.Object({ epid: t.String() }),
  getProductHeaders: t.Object({ 'x-ebay-c-marketplace-id': t.Optional(t.String()) }),
} as const

export type ProductModel = {
  [k in keyof typeof ProductModel]: UnwrapSchema<(typeof ProductModel)[k]>
}
