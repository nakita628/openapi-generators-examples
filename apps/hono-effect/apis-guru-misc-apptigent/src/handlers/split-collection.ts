import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCollectionSplitSchema } from '../components'

export const splitCollectionHandler = new Hono().post(
  '/SplitCollection',
  sValidator('json', Schema.toStandardSchemaV1(InputCollectionSplitSchema)),
  (c) => { throw new Error('Not implemented') },
)
