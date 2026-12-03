import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, FieldSchema, OrganicResultSchema, ScrapeResultSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/v1/fields',
    describeRoute({
      description: 'Fields that can be requested',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FieldSchema))),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(FieldSchema))),
            },
          },
          description: 'Fields that can be requested',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ callback: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/v1/organic',
    describeRoute({
      description: 'Return relevance-based results from search queries\n',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(OrganicResultSchema)),
            },
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(OrganicResultSchema)),
            },
          },
          description: 'Organic Search API. Returns results in descending relevance order',
        },
        default: {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          field: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('identifier'))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          total_only: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/v1/scrape',
    describeRoute({
      description: 'Scrape search results from Internet Archive, allowing a scrolling cursor\n',
      responses: {
        '200': {
          content: {
            'application/javascript': {
              schema: resolver(Schema.toStandardSchemaV1(ScrapeResultSchema)),
            },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ScrapeResultSchema)) },
          },
          description: 'Scaping API',
        },
        default: {
          content: {
            'application/javascript': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Unexpected error',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          q: Schema.optionalKey(Schema.String),
          field: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 250, {
              expected: 'a string of at most 250 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('identifier'))),
          sort: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 5, {
                expected: 'a string of at least 5 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 250, {
                expected: 'a string of at most 250 characters',
              }),
            ),
          ),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1000))),
          cursor: Schema.optionalKey(Schema.String),
          total_only: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          callback: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
