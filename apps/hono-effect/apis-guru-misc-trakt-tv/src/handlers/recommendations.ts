import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const recommendationsHandler = new Hono()
  .get(
    '/recommendations/movies',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_collected: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          ignore_watchlisted: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recommendations/movies/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recommendations/shows',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ignore_collected: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          ignore_watchlisted: Schema.optionalKey(Schema.Literals(['true', 'false'])),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/recommendations/shows/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'trakt-api-version': Schema.optionalKey(Schema.String),
          'trakt-api-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
