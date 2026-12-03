import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const streamsHandler = new Hono().post(
  '/streams',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        callbackUrl: Schema.String.check(
          Schema.makeFilter((input) => URL.canParse(input)),
        ).annotate({ jsonSchemaExamples: ['https://tonys-server.com'] }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
