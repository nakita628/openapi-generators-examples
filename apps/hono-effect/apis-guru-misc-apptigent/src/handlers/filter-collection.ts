import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCollectionFilterSchema } from '../components'

export const filterCollectionHandler = new Hono().post(
  '/FilterCollection',
  sValidator('json', Schema.toStandardSchemaV1(InputCollectionFilterSchema)),
  (c) => { throw new Error('Not implemented') },
)
