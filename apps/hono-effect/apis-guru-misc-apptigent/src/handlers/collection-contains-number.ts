import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCollectionSearchNumericSchema } from '../components'

export const collectionContainsNumberHandler = new Hono().post(
  '/CollectionContainsNumber',
  sValidator('json', Schema.toStandardSchemaV1(InputCollectionSearchNumericSchema)),
  (c) => { throw new Error('Not implemented') },
)
