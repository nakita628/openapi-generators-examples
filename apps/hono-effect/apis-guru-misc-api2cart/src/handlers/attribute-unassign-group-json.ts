import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const attributeUnassignGroupJsonHandler = new Hono().post(
  '/attribute.unassign.group.json',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, group_id: Schema.String })),
  ),
  (c) => { throw new Error('Not implemented') },
)
