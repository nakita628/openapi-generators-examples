import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const tagGroupsJsonHandler = new Hono()
  .get('/tag_groups.json', (c) => { throw new Error('Not implemented') })
  .post(
    '/tag_groups.json',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ name: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['name'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
