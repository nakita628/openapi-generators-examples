import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCollectionModifySchema } from '../components'

export const addToCollectionHandler = new Hono().post(
  '/AddToCollection',
  tbValidator('json', InputCollectionModifySchema),
  (c) => { throw new Error('Not implemented') },
)
