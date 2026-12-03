import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pinsUpdateHandler = new Hono().post(
  '/pins.update',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isUUID()).annotate({
          description: 'Unique identifier for the pin.',
        }),
        index: Schema.String.annotate({ description: 'The fractional index to move the pin to.' }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
