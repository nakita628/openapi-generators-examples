import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CategoriesGetRequestSchema } from '../components'

export const categoriesHandler = new Hono().post(
  '/categories/get',
  tbValidator('json', CategoriesGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
