import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCollectionModifySchema } from '../components'

export const removeFromCollectionHandler = new Hono().post(
  '/RemoveFromCollection',
  sValidator('json', Schema.toStandardSchemaV1(InputCollectionModifySchema)),
  (c) => { throw new Error('Not implemented') },
)
