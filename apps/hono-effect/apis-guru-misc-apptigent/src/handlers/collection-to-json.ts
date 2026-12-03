import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCollectionConversionSchema } from '../components'

export const collectionToJsonHandler = new Hono().post(
  '/CollectionToJSON',
  sValidator('json', Schema.toStandardSchemaV1(InputCollectionConversionSchema)),
  (c) => { throw new Error('Not implemented') },
)
