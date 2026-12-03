import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCollectionConversionSchema } from '../components'

export const collectionToJsonHandler = new Hono().post(
  '/CollectionToJSON',
  tbValidator('json', InputCollectionConversionSchema),
  (c) => { throw new Error('Not implemented') },
)
