import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCollectionConversionSchema } from '../components'

export const collectionToJsonHandler = new Hono().post(
  '/CollectionToJSON',
  sValidator('json', InputCollectionConversionSchema),
  (c) => { throw new Error('Not implemented') },
)
