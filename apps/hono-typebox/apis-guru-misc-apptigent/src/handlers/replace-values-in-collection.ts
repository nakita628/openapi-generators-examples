import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { InputCollectionReplaceSchema } from '../components'

export const replaceValuesInCollectionHandler = new Hono().post(
  '/ReplaceValuesInCollection',
  tbValidator('json', InputCollectionReplaceSchema),
  (c) => { throw new Error('Not implemented') },
)
