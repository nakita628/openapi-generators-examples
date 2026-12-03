import { Hono } from 'hono'
import { getCategoryCountJsonHandler } from '../routes'

export const categoryCountJsonHandler = new Hono().get(
  '/category.count.json',
  getCategoryCountJsonHandler(async (c, { query }) => { throw new Error('Not implemented') }),
)
