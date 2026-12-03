import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v3Handler = new Hono().get(
  '/v3/media/:file_id',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        file_id: Schema.String.annotate({
          jsonSchemaExamples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
        }),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
