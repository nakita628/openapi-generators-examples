import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  _400Response,
  _402Response,
  _403Response,
  _429Response,
  _500Response,
  _502Response,
  _504Response,
} from '../components'

export const selectedHandler = new Hono().get(
  '/selected',
  describeRoute({
    description: 'Returns just HTML on success, JSON on error',
    operationId: 'getSelected',
    responses: {
      '200': {
        content: {
          'text/html': {
            example: '<a href="https://www.iana.org/domains/example">More information...</a>',
            schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
          },
        },
        description: 'Success',
      },
      '400': _400Response,
      '402': _402Response,
      '403': _403Response,
      '429': _429Response,
      '500': _500Response,
      '502': _502Response,
      '504': _504Response,
    },
    summary: 'HTML of a selected page area by URL and CSS selector',
    tags: ['Selected HTML'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        selector: Schema.optionalKey(Schema.String),
        url: Schema.String,
        headers: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
        timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            Schema.isLessThanOrEqualTo(30000),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(10000))),
        js: Schema.String.check(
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
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        js_timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
            Schema.isLessThanOrEqualTo(20000),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(2000))),
        proxy: Schema.Literals(['datacenter', 'residential']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('datacenter')),
        ),
        country: Schema.Literals(['us', 'gb', 'de', 'it', 'fr', 'ca', 'es', 'ru', 'jp', 'kr']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('us')),
        ),
        device: Schema.Literals(['desktop', 'mobile', 'tablet']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('desktop')),
        ),
        error_on_404: Schema.String.check(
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
        error_on_redirect: Schema.String.check(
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
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
