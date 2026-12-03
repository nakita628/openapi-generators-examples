import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const getBrandsHandler = new Hono().get(
  '/getBrands',
  sValidator('query', v.object({ jwt: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
