import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { LocationInputSchema } from '../components'

export const analyzeLocationHandler = new Hono().post(
  '/analyze-location',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        catalogFileName: Schema.optionalKey(Schema.String),
        location: LocationInputSchema,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
