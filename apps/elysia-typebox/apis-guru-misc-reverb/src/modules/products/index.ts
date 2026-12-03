import { Elysia, t } from 'elysia'
import { ProductsModel } from './model'

export const products = new Elysia()
  .get('/products/reviews/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.getProductsReviewsByIdParams,
    response: { default: t.Void() },
    detail: {
      tags: ['products'],
      summary: 'View a review',
      description: 'View a review',
      operationId: 'getProductsReviewsById',
    },
  })
  .put('/products/reviews/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.putProductsReviewsByIdParams,
    body: ProductsModel.putProductsReviewsByIdBody,
    response: { default: t.Void() },
    detail: {
      tags: ['products'],
      summary: 'Update a review',
      description: 'Update a review',
      operationId: 'putProductsReviewsById',
      security: [{ oauth2: ['write_reviews'] }],
    },
  })
  .get('/products/:slug/reviews', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.getProductsBySlugReviewsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['products'],
      summary: 'View reviews of a comparison shopping page',
      description: 'View reviews of a comparison shopping page',
      operationId: 'getProductsBySlugReviews',
    },
  })
  .post('/products/:slug/reviews', ({ params }) => { throw new Error('Not implemented') }, {
    params: ProductsModel.postProductsBySlugReviewsParams,
    response: { default: t.Void() },
    detail: {
      tags: ['products'],
      summary: 'Create a review for a product',
      description: 'Create a review for a product',
      operationId: 'postProductsBySlugReviews',
      security: [{ oauth2: ['write_reviews'] }],
    },
  })
