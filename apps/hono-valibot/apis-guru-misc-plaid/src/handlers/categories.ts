import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CategoriesGetRequestSchema } from '../components'

export const categoriesHandler = new Hono().post(
  '/categories/get',
  sValidator('json', CategoriesGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
