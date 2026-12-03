import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCollectionFilterSchema } from '../components'

export const filterCollectionHandler = new Hono().post(
  '/FilterCollection',
  sValidator('json', InputCollectionFilterSchema),
  (c) => { throw new Error('Not implemented') },
)
