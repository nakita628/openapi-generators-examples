import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCollectionSearchNumericSchema } from '../components'

export const collectionContainsNumberHandler = new Hono().post(
  '/CollectionContainsNumber',
  sValidator('json', InputCollectionSearchNumericSchema),
  (c) => { throw new Error('Not implemented') },
)
