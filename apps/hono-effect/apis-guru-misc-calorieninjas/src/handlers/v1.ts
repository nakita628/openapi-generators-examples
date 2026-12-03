import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v1Handler = new Hono().get(
  '/v1/nutrition',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        query: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 1500, {
            expected: 'a string of at most 1500 characters',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
