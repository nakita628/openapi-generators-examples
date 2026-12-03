import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const getBrandsHandler = new Hono().get(
  '/getBrands',
  sValidator('query', type({ jwt: 'string' })),
  (c) => { throw new Error('Not implemented') },
)
