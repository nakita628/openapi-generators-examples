import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCollectionModifySchema } from '../components'

export const addToCollectionHandler = new Hono().post(
  '/AddToCollection',
  sValidator('json', InputCollectionModifySchema),
  (c) => { throw new Error('Not implemented') },
)
