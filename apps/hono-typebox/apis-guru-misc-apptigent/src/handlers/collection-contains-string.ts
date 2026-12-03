import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCollectionSearchSchema } from '../components'

export const collectionContainsStringHandler = new Hono().post(
  '/CollectionContainsString',
  tbValidator('json', InputCollectionSearchSchema),
  (c) => { throw new Error('Not implemented') },
)
