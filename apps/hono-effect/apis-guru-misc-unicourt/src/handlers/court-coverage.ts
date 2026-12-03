import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const courtCoverageHandler = new Hono().get(
  '/courtCoverage/:courtId',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        courtId: Schema.String.check(
          Schema.makeFilter((input) => [...input].length === 18, {
            expected: 'a string of 18 characters',
          }),
        ).annotate({ jsonSchemaExamples: ['CORTV4vCEaKrhystBz'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
