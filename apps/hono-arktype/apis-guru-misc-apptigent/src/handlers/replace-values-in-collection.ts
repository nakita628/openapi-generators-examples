import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { InputCollectionReplaceSchema } from '../components'

export const replaceValuesInCollectionHandler = new Hono().post(
  '/ReplaceValuesInCollection',
  sValidator('json', InputCollectionReplaceSchema),
  (c) => { throw new Error('Not implemented') },
)
