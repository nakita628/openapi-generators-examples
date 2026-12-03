import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCollectionSplitSchema } from '../components'

export const splitCollectionHandler = new Hono().post(
  '/SplitCollection',
  sValidator('json', InputCollectionSplitSchema),
  (c) => { throw new Error('Not implemented') },
)
