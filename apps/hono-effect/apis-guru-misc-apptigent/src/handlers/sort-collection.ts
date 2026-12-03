import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCollectionSortSchema } from '../components'

export const sortCollectionHandler = new Hono().post(
  '/SortCollection',
  sValidator('json', Schema.toStandardSchemaV1(InputCollectionSortSchema)),
  (c) => { throw new Error('Not implemented') },
)
