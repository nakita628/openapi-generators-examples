import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCollectionSearchSchema } from '../components'

export const collectionStartsWithStringHandler = new Hono().post(
  '/CollectionStartsWithString',
  sValidator('json', Schema.toStandardSchemaV1(InputCollectionSearchSchema)),
  (c) => { throw new Error('Not implemented') },
)
