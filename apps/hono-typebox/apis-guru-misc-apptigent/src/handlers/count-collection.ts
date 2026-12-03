import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCollectionCountSchema } from '../components'

export const countCollectionHandler = new Hono().post(
  '/CountCollection',
  tbValidator('json', InputCollectionCountSchema),
  (c) => { throw new Error('Not implemented') },
)
