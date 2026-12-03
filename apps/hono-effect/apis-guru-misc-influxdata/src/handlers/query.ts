import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { InfluxQLQuerySchema, LanguageRequestSchema, QuerySchema } from '../components'

export const queryHandler = new Hono()
  .post(
    '/query',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          org: Schema.optionalKey(Schema.String),
          orgID: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'zap-trace-span': Schema.optionalKey(Schema.String),
          'accept-encoding': Schema.Literals(['gzip', 'identity'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('identity')))
            .annotate({
              description:
                'Specifies that the query response in the body should be encoded with gzip or not encoded with identity.',
            }),
          'content-type': Schema.optionalKey(
            Schema.Literals(['application/json', 'application/vnd.flux']),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Union([QuerySchema, InfluxQLQuerySchema]))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/analyze',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'zap-trace-span': Schema.optionalKey(Schema.String),
          'content-type': Schema.optionalKey(Schema.Literal('application/json')),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(QuerySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/query/ast',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'zap-trace-span': Schema.optionalKey(Schema.String),
          'content-type': Schema.optionalKey(Schema.Literal('application/json')),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LanguageRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/suggestions',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/query/suggestions/:name',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'zap-trace-span': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
