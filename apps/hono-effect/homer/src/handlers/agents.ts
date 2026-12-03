import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { AgentSubSchema, AgentSearchRequestSchema } from '../components'

export const agentsHandler = new Hono()
  .get(
    '/agents/subscriptions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          'filter[type]': Schema.optionalKey(Schema.String),
          'filter[node]': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agents/subscriptions',
    sValidator('json', Schema.toStandardSchemaV1(AgentSubSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agents/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/agents/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AgentSubSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agents/subscriptions/:subscriptionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ subscriptionId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agents/types',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
          search: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agents/types/:type',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'page[limit]': Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(1),
                Schema.isLessThanOrEqualTo(1000),
              ),
          ),
          'page[cursor]': Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agents/search',
    sValidator('json', Schema.toStandardSchemaV1(AgentSearchRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
