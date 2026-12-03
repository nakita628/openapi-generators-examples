import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCollectionSearchSchema } from '../components'

export const collectionEndsWithStringHandler = new Hono().post(
  '/CollectionEndsWithString',
  sValidator('json', InputCollectionSearchSchema),
  (c) => { throw new Error('Not implemented') },
)
