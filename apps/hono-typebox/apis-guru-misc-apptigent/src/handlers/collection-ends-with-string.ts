import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCollectionSearchSchema } from '../components'

export const collectionEndsWithStringHandler = new Hono().post(
  '/CollectionEndsWithString',
  tbValidator('json', InputCollectionSearchSchema),
  (c) => { throw new Error('Not implemented') },
)
