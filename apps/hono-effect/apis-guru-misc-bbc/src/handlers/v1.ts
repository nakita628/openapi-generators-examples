import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const v1Handler = new Hono()
  .get(
    '/v1/brands/:pid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/brands/:pid/franchises/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/episodes/:pid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/episodes/:pid/ancestors/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/episodes/:pid/formats/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/episodes/:pid/genre_groups/',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/images/:pid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/master_brands/:mbid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mbid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/promotions/:pid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ pid: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
