import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ConnectionSchema,
  ConnectionImportDataSchema,
  ConsumerSchema,
  SessionSchema,
  UpdateConsumerRequestSchema,
} from '../components'

export const vaultHandler = new Hono()
  .get(
    '/vault/authorize/:service_id/:application_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, application_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          state: Schema.String,
          redirect_uri: Schema.String,
          scope: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/callback',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ state: Schema.String, code: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api: Schema.optionalKey(Schema.String),
          configured: Schema.optionalKey(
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
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections/:unified_api/:service_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConnectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vault/connections/:unified_api/:service_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/connections/:unified_api/:service_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConnectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id/import',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConnectionImportDataSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/connections/:unified_api/:service_id/token',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, unified_api: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({}), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(Schema.makeFilter((input) => Object.keys(input).length === 0)),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/connections/:unified_api/:service_id/:resource/config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          unified_api: Schema.String,
          service_id: Schema.String,
          resource: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/connections/:unified_api/:service_id/:resource/config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          service_id: Schema.String,
          unified_api: Schema.String,
          resource: Schema.String,
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConnectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/consumers',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConsumerSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers/:consumer_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consumer_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/vault/consumers/:consumer_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consumer_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/vault/consumers/:consumer_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consumer_id: Schema.String }))),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateConsumerRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/consumers/:consumer_id/stats',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ consumer_id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ start_datetime: Schema.String, end_datetime: Schema.String }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'x-apideck-app-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/logs',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          filter: Schema.optionalKey(
            Schema.Struct({
              connector_id: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['crm+salesforce'] }),
              ),
              exclude_unified_apis: Schema.optionalKey(
                Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: ['vault,proxy'] }),
              ),
              status_code: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) => (input === 'null' ? null : input),
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.NullOr(
                      Schema.String.check(
                        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                      ).pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      ),
                    ),
                  ),
                ).annotate({ jsonSchemaExamples: [201] }),
              ),
            }),
          ),
          cursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
              Schema.isLessThanOrEqualTo(200),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-app-id': Schema.String,
          'x-apideck-consumer-id': Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/vault/revoke/:service_id/:application_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ service_id: Schema.String, application_id: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ state: Schema.String, redirect_uri: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/vault/sessions',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'x-apideck-consumer-id': Schema.String,
          'x-apideck-app-id': Schema.String,
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(SessionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
