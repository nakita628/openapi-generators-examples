import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { PossibleListsSchema } from '../components'

export const namesHandler = new Hono().get(
  '/names/',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ name: Schema.String, list: Schema.optionalKey(PossibleListsSchema) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
