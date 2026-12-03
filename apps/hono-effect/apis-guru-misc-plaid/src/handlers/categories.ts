import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CategoriesGetRequestSchema } from '../components'

export const categoriesHandler = new Hono().post(
  '/categories/get',
  sValidator('json', Schema.toStandardSchemaV1(CategoriesGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
