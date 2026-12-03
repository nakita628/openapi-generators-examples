import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { SearchRequestSchema } from '../components'

export const searchHandler = new Hono().post(
  '/search',
  sValidator('json', Schema.toStandardSchemaV1(SearchRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
