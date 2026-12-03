import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { InputCollectionCountSchema } from '../components'

export const countCollectionHandler = new Hono().post(
  '/CountCollection',
  sValidator('json', Schema.toStandardSchemaV1(InputCollectionCountSchema)),
  (c) => { throw new Error('Not implemented') },
)
