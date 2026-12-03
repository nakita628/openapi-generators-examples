import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const productsHandler = new Hono()
  .get('/products/reviews/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/products/reviews/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'json',
      Type.Object({
        body: Type.Optional(Type.String({ description: 'Content of the review' })),
        rating: Type.Optional(Type.Integer({ description: 'Rating from 1 to 5' })),
        title: Type.Optional(Type.String({ description: 'Title for the review' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/products/:slug/reviews',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/products/:slug/reviews',
    tbValidator('param', Type.Object({ slug: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
