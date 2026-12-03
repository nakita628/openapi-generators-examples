import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  NiResponseAsyncSchema,
  NiResponseJsonAdvancedRoamingUnknownSchema,
  NiResponseJsonAdvancedSyncSchema,
  NiResponseXmlAdvancedSchema,
} from '../components'

export const advancedHandler = new Hono()
  .get(
    '/advanced/async/:format',
    describeRoute({
      description:
        'Provides [advanced number insight](/number-insight/overview#basic-standard-and-advanced-apis) number information **asynchronously** using the URL specified in the `callback` parameter.  recommends asynchronous use of the Number Insight Advanced API, to avoid timeouts.\n\nNote that this endpoint also supports `POST` requests.\n',
      operationId: 'getNumberInsightAsync',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Union([NiResponseAsyncSchema]))),
            },
            'text/xml': { schema: resolver(Schema.toStandardSchemaV1(NiResponseAsyncSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Advanced Number Insight (async)',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          callback: Schema.String,
          number: Schema.String.check(Schema.isPattern(/^[0-9-+\(\)\s]*$/)),
          country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
          cnam: Schema.String.check(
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
          ip: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/advanced/:format',
    describeRoute({
      description:
        'Provides [advanced number insight](/number-insight/overview#basic-standard-and-advanced-apis) information about a number synchronously, in the same way that the basic and standard endpoints do.\n\nVonage recommends accessing the Advanced API **asynchronously** using the `/advanced/async` endpoint, to avoid timeouts.\n\nNote that this endpoint also supports `POST` requests.\n',
      operationId: 'getNumberInsightAdvanced',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    NiResponseJsonAdvancedSyncSchema,
                    NiResponseJsonAdvancedRoamingUnknownSchema,
                  ]),
                ),
              ),
            },
            'text/xml': {
              schema: resolver(Schema.toStandardSchemaV1(NiResponseXmlAdvancedSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Advanced Number Insight (sync)',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ format: Schema.Literals(['json', 'xml']) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          real_time_data: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          number: Schema.String.check(Schema.isPattern(/^[0-9-+\(\)\s]*$/)),
          country: Schema.optionalKey(Schema.String.check(Schema.isPattern(/[A-Z]{2}/))),
          cnam: Schema.String.check(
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
          ip: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
