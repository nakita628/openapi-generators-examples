import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCollectionSearchSchema } from '../components'

export const collectionContainsStringHandler = new Hono().post(
  '/CollectionContainsString',
  sValidator('json', InputCollectionSearchSchema),
  (c) => { throw new Error('Not implemented') },
)
