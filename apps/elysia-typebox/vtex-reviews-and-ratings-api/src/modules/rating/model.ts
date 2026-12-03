import { t, type UnwrapSchema } from 'elysia'

export const RatingModel = {
  GetProductRatingParams: t.Object({ productId: t.String({ example: '1' }) }),
  GetProductRatingHeaders: t.Object({
    'content-type': t.String({ default: 'application/json' }),
    accept: t.String({ default: 'application/json' }),
  }),
  GetProductRatingResponse200: t.Object(
    {
      average: t.Optional(
        t.Number({ example: 3.86, description: 'Avarage rating of the product.' }),
      ),
      totalCount: t.Optional(
        t.Number({ example: 7, description: 'Total amount of ranting of the product.' }),
      ),
    },
    { example: { average: 3.86, totalCount: 7 }, description: '' },
  ),
} as const

export type RatingModel = { [k in keyof typeof RatingModel]: UnwrapSchema<(typeof RatingModel)[k]> }
