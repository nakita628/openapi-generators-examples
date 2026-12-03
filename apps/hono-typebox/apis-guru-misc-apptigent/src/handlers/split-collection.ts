import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCollectionSplitSchema } from '../components'

export const splitCollectionHandler = new Hono().post(
  '/SplitCollection',
  tbValidator('json', InputCollectionSplitSchema),
  (c) => { throw new Error('Not implemented') },
)
