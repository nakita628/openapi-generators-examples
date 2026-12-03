import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCollectionFilterSchema } from '../components'

export const filterCollectionHandler = new Hono().post(
  '/FilterCollection',
  tbValidator('json', InputCollectionFilterSchema),
  (c) => { throw new Error('Not implemented') },
)
