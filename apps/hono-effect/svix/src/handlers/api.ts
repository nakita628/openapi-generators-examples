import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AppPortalAccessInSchema,
  ApplicationInSchema,
  OrderingSchema,
  ApplicationPatchSchema,
  EndpointInSchema,
  EndpointUpdateSchema,
  EndpointPatchSchema,
  EndpointSecretRotateInSchema,
  EventExampleInSchema,
  RecoverInSchema,
  EndpointHeadersPatchInSchema,
  EndpointHeadersInSchema,
  EventTypeInSchema,
  EventTypeUpdateSchema,
  EventTypePatchSchema,
  MessageInSchema,
  BulkExpungeContentsInSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/v1/health/ping', (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/api/v1/health/ping', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/health', (c) => { throw new Error('Not implemented') })
  .on('HEAD', '/api/v1/health', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/auth/logout',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/auth/app-portal-access/:app_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(AppPortalAccessInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ).annotate({ description: 'Limit the number of returned items' }),
          ),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The iterator returned from a prior invocation',
              jsonSchemaExamples: ['app_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          order: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(OrderingSchema)),
            ).annotate({ description: 'The sorting order of the returned items' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          get_if_exists: Schema.String.check(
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
            .annotate({
              description:
                "Get an existing application, or create a new one if doesn't exist. It's two separate functions in the libs.",
            }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/app/:app_id', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/app/:app_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ApplicationInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/app/:app_id', (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/v1/app/:app_id',
    sValidator('json', Schema.toStandardSchemaV1(ApplicationPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ).annotate({ description: 'Limit the number of returned items' }),
          ),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The iterator returned from a prior invocation',
              jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          order: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(OrderingSchema)),
            ).annotate({ description: 'The sorting order of the returned items' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EndpointInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EndpointUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EndpointPatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/secret/rotate',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EndpointSecretRotateInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/stats',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          until: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/send-example',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EventExampleInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/recover',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(RecoverInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EndpointHeadersInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/headers',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EndpointHeadersPatchInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ).annotate({ description: 'Limit the number of returned items' }),
          ),
          iterator: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({
              description: 'The iterator returned from a prior invocation',
              jsonSchemaExamples: ['user.signup'],
            }),
          ),
          order: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) => (input === 'null' ? null : input),
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.NullOr(OrderingSchema)),
            ).annotate({ description: 'The sorting order of the returned items' }),
          ),
          include_archived: Schema.String.check(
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
            .annotate({
              description:
                'When `true` archived (deleted but not expunged) items are included in the response',
            }),
          with_content: Schema.String.check(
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
            .annotate({
              description:
                'When `true` the full item (including the schema) is included in the response',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/event-type',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EventTypeInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/event-type/:event_type_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_type_name: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user.signup'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/event-type/:event_type_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_type_name: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user.signup'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EventTypeUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/event-type/:event_type_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_type_name: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user.signup'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expunge: Schema.String.check(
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
            .annotate({
              description:
                'By default event types are archived when "deleted". Passing this to `true` deletes them entirely.',
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/event-type/:event_type_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          event_type_name: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['user.signup'] }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(EventTypePatchSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ).annotate({ description: 'Limit the number of returned items' }),
          ),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The iterator returned from a prior invocation',
              jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          channel: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({
              description: 'Filter response based on the channel',
              jsonSchemaExamples: ['project_1337'],
            }),
          ),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Only include items created before a certain date' }),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Only include items created after a certain date' }),
          ),
          with_content: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ description: 'When `true` message payloads are included in the response' }),
          event_types: Schema.optionalKey(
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
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.check(
                          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                          Schema.makeFilter((input) => [...input].length <= 256, {
                            expected: 'a string of at most 256 characters',
                          }),
                        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
                      ).check(Schema.isUnique()),
                    ),
                  ),
                ),
              ),
            ).annotate({ description: 'Filter response based on the event type' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          with_content: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ description: 'When `true` message payloads are included in the response' }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(MessageInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          with_content: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ description: 'When `true` message payloads are included in the response' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/bulk-expunge',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BulkExpungeContentsInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
          attempt_id: Schema.String.annotate({
            jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/app/:app_id/msg/:msg_id/attempt/:attempt_id/content',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
          attempt_id: Schema.String.annotate({
            jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ).annotate({ description: 'Limit the number of returned items' }),
          ),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The iterator returned from a prior invocation',
              jsonSchemaExamples: ['ep_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/app/:app_id/msg/:msg_id/endpoint/:endpoint_id/resend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'idempotency-key': Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/endpoint/:endpoint_id/msg',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ).annotate({ description: 'Limit the number of returned items' }),
          ),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The iterator returned from a prior invocation',
              jsonSchemaExamples: ['msg_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          channel: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({
              description: 'Filter response based on the channel',
              jsonSchemaExamples: ['project_1337'],
            }),
          ),
          status: Schema.optionalKey(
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
                    .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3]))),
                ),
              ),
            ).annotate({ description: 'Filter response based on the delivery status' }),
          ),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Only include items created before a certain date' }),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Only include items created after a certain date' }),
          ),
          with_content: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ description: 'When `true` message payloads are included in the response' }),
          event_types: Schema.optionalKey(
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
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.check(
                          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                          Schema.makeFilter((input) => [...input].length <= 256, {
                            expected: 'a string of at most 256 characters',
                          }),
                        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
                      ).check(Schema.isUnique()),
                    ),
                  ),
                ),
              ),
            ).annotate({ description: 'Filter response based on the event type' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/endpoint/:endpoint_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          endpoint_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-ep-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ).annotate({ description: 'Limit the number of returned items' }),
          ),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The iterator returned from a prior invocation',
              jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          status: Schema.optionalKey(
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
                    .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3]))),
                ),
              ),
            ).annotate({ description: 'Filter response based on the delivery status' }),
          ),
          status_code_class: Schema.optionalKey(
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
                    .pipe(Schema.decodeTo(Schema.Literals([0, 100, 200, 300, 400, 500]))),
                ),
              ),
            ).annotate({ description: 'Filter response based on the HTTP status code' }),
          ),
          channel: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({
              description: 'Filter response based on the channel',
              jsonSchemaExamples: ['project_1337'],
            }),
          ),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Only include items created before a certain date' }),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Only include items created after a certain date' }),
          ),
          with_content: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ description: 'When `true` attempt content is included in the response' }),
          event_types: Schema.optionalKey(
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
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.check(
                          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                          Schema.makeFilter((input) => [...input].length <= 256, {
                            expected: 'a string of at most 256 characters',
                          }),
                        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
                      ).check(Schema.isUnique()),
                    ),
                  ),
                ),
              ),
            ).annotate({ description: 'Filter response based on the event type' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/app/:app_id/attempt/msg/:msg_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          app_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-app-identifier'] }),
          msg_id: Schema.String.check(
            Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 256, {
              expected: 'a string of at most 256 characters',
            }),
          ).annotate({ jsonSchemaExamples: ['unique-msg-identifier'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.optionalKey(
            Schema.BigIntFromString.check(
              Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
              Schema.isGreaterThanOrEqualToBigInt(0n),
            ).annotate({ description: 'Limit the number of returned items' }),
          ),
          iterator: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'The iterator returned from a prior invocation',
              jsonSchemaExamples: ['atmpt_1srOrx2ZWZBpBUvZwXKQmoEYga2'],
            }),
          ),
          status: Schema.optionalKey(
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
                    .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3]))),
                ),
              ),
            ).annotate({ description: 'Filter response based on the delivery status' }),
          ),
          status_code_class: Schema.optionalKey(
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
                    .pipe(Schema.decodeTo(Schema.Literals([0, 100, 200, 300, 400, 500]))),
                ),
              ),
            ).annotate({ description: 'Filter response based on the HTTP status code' }),
          ),
          channel: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length <= 128, {
                  expected: 'a string of at most 128 characters',
                }),
              ),
            ).annotate({
              description: 'Filter response based on the channel',
              jsonSchemaExamples: ['project_1337'],
            }),
          ),
          endpoint_id: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            ).annotate({
              description: 'Filter the attempts based on the attempted endpoint',
              jsonSchemaExamples: ['unique-ep-identifier'],
            }),
          ),
          before: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Only include items created before a certain date' }),
          ),
          after: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({ description: 'Only include items created after a certain date' }),
          ),
          with_content: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
            .annotate({ description: 'When `true` attempt content is included in the response' }),
          event_types: Schema.optionalKey(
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
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.String.check(
                          Schema.isPattern(/^[a-zA-Z0-9\-_.]+$/),
                          Schema.makeFilter((input) => [...input].length <= 256, {
                            expected: 'a string of at most 256 characters',
                          }),
                        ).annotate({ jsonSchemaExamples: ['user.signup'] }),
                      ).check(Schema.isUnique()),
                    ),
                  ),
                ),
              ),
            ).annotate({ description: 'Filter response based on the event type' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
