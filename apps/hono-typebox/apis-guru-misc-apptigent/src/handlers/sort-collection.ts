import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCollectionSortSchema } from '../components'

export const sortCollectionHandler = new Hono().post(
  '/SortCollection',
  tbValidator('json', InputCollectionSortSchema),
  (c) => { throw new Error('Not implemented') },
)
