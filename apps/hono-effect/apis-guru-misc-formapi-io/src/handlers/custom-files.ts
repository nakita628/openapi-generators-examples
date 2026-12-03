import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const customFilesHandler = new Hono().post(
  '/custom_files',
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          cache_id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['cache_id'].includes(key)),
          ),
        )
        .annotate({ jsonSchemaExamples: [{ cache_id: '00000000000000001.pdf' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
