import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCollectionSearchNumericSchema } from '../components'

export const collectionContainsNumberHandler = new Hono().post(
  '/CollectionContainsNumber',
  tbValidator('json', InputCollectionSearchNumericSchema),
  (c) => { throw new Error('Not implemented') },
)
