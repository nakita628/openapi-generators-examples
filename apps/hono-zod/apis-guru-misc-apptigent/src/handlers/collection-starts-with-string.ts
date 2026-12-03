import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCollectionSearchSchema } from '../components'

export const collectionStartsWithStringHandler = new Hono().post(
  '/CollectionStartsWithString',
  sValidator('json', InputCollectionSearchSchema),
  (c) => { throw new Error('Not implemented') },
)
