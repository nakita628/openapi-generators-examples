import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCollectionCountSchema } from '../components'

export const countCollectionHandler = new Hono().post(
  '/CountCollection',
  sValidator('json', InputCollectionCountSchema),
  (c) => { throw new Error('Not implemented') },
)
