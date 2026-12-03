import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCollectionSearchSchema } from '../components'

export const collectionStartsWithStringHandler = new Hono().post(
  '/CollectionStartsWithString',
  tbValidator('json', InputCollectionSearchSchema),
  (c) => { throw new Error('Not implemented') },
)
