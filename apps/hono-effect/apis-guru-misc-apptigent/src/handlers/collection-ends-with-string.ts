import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCollectionSearchSchema } from '../components'

export const collectionEndsWithStringHandler = new Hono().post(
  '/CollectionEndsWithString',
  sValidator('json', Schema.toStandardSchemaV1(InputCollectionSearchSchema)),
  (c) => { throw new Error('Not implemented') },
)
