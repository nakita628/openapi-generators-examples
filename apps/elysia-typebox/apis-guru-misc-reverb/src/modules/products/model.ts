import { t, type UnwrapSchema } from 'elysia'

export const ProductsModel = {
  getProductsReviewsByIdParams: t.Object({ id: t.String() }),
  putProductsReviewsByIdParams: t.Object({ id: t.String() }),
  putProductsReviewsByIdBody: t.Object({
    body: t.Optional(t.String({ description: 'Content of the review' })),
    rating: t.Optional(t.Integer({ maximum: 9007199254740991, description: 'Rating from 1 to 5' })),
    title: t.Optional(t.String({ description: 'Title for the review' })),
  }),
  getProductsBySlugReviewsParams: t.Object({ slug: t.String() }),
  postProductsBySlugReviewsParams: t.Object({ slug: t.String() }),
} as const

export type ProductsModel = {
  [k in keyof typeof ProductsModel]: UnwrapSchema<(typeof ProductsModel)[k]>
}
