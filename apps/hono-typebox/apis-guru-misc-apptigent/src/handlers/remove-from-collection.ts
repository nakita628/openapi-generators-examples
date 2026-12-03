import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCollectionModifySchema } from '../components'

export const removeFromCollectionHandler = new Hono().post(
  '/RemoveFromCollection',
  tbValidator('json', InputCollectionModifySchema),
  (c) => { throw new Error('Not implemented') },
)
