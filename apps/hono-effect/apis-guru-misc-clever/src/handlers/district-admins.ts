import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const districtAdminsHandler = new Hono()
  .get(
    '/district_admins',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          starting_after: Schema.optionalKey(Schema.String),
          ending_before: Schema.optionalKey(Schema.String),
          show_links: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/district_admins/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
