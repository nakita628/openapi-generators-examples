import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCollectionReplaceSchema } from '../components'

export const replaceValuesInCollectionHandler = new Hono().post(
  '/ReplaceValuesInCollection',
  sValidator('json', Schema.toStandardSchemaV1(InputCollectionReplaceSchema)),
  (c) => { throw new Error('Not implemented') },
)
