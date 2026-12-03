import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoriesHandler = new Hono()
  .get('/categories', (c) => { throw new Error('Not implemented') })
  .get('/categories/:category', sValidator('param', z.object({ category: z.string() })), (c) => { throw new Error('Not implemented') })
