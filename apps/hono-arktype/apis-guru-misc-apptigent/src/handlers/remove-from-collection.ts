import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCollectionModifySchema } from '../components'

export const removeFromCollectionHandler = new Hono().post(
  '/RemoveFromCollection',
  sValidator('json', InputCollectionModifySchema),
  (c) => { throw new Error('Not implemented') },
)
