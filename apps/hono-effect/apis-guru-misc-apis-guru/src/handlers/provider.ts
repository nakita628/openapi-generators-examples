import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const providerHandler = new Hono().get(
  '/:provider/services.json',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        provider: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 255, {
            expected: 'a string of at most 255 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['apis.guru'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
