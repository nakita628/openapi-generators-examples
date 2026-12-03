import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  BatchInputPublicStatusRequestSchema,
  BatchInputStringSchema,
  PartialPublicStatusRequestSchema,
} from '../components'

export const communicationPreferencesHandler = new Hono()
  .get(
    '/communication-preferences/2026-09/definitions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          businessUnitId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          includeTranslations: Schema.optionalKey(
            Schema.String.check(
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
              .annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/read',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
          businessUnitId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputStringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
          businessUnitId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          verbose: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputStringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/unsubscribe-all/read',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
          businessUnitId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BatchInputStringSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/batch/write',
    sValidator('json', Schema.toStandardSchemaV1(BatchInputPublicStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/communication-preferences/2026-09/statuses/:subscriberIdString',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriberIdString: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
          businessUnitId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/:subscriberIdString',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriberIdString: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(PartialPublicStatusRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/communication-preferences/2026-09/statuses/:subscriberIdString/unsubscribe-all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriberIdString: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
          businessUnitId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          verbose: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/communication-preferences/2026-09/statuses/:subscriberIdString/unsubscribe-all',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriberIdString: Schema.String.annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          channel: Schema.Literal('EMAIL').annotate({ jsonSchemaExamples: [null] }),
          businessUnitId: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ).annotate({ jsonSchemaExamples: [null] }),
          ),
          verbose: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
