import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCollectionSortSchema } from '../components'

export const sortCollectionHandler = new Hono().post(
  '/SortCollection',
  sValidator('json', InputCollectionSortSchema),
  (c) => { throw new Error('Not implemented') },
)
