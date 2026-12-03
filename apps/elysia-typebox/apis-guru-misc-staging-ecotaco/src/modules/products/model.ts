import { t, type UnwrapSchema } from 'elysia'

export const ProductsModel = {
  ListAllProductsHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
  GetAProductParams: t.Object({ id: t.Number() }),
  GetAProductHeaders: t.Object({
    accept: t.Optional(t.String()),
    'accept-language': t.Optional(t.String()),
  }),
} as const

export type ProductsModel = {
  [k in keyof typeof ProductsModel]: UnwrapSchema<(typeof ProductsModel)[k]>
}
