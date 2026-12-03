import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const judgeHandler = new Hono().get(
  '/judge/:judgeId',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        judgeId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 18, {
            expected: 'a string of 18 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['JUDGgue04d2894de7a'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
