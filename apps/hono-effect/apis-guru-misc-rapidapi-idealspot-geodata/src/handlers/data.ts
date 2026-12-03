import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const dataHandler = new Hono()
  .get(
    '/data/insights',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-rapidapi-key': Schema.String, 'x-rapidapi-host': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/insights/:insight_id:',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'insight_id:': Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-rapidapi-key': Schema.String, 'x-rapidapi-host': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data/insights/:insight_id:/query',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ 'insight_id:': Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ version: Schema.String, 'location[]': Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'x-rapidapi-key': Schema.String, 'x-rapidapi-host': Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
