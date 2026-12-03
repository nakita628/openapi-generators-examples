import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoriesHandler = new Hono()
  .get('/categories', (c) => { throw new Error('Not implemented') })
  .get('/categories/:category', sValidator('param', v.object({ category: v.string() })), (c) => { throw new Error('Not implemented') })
