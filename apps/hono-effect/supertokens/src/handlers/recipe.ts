import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { UserIdSchema, TenantInputSchema, TenantInputV2Schema } from '../components'

export const recipeHandler = new Hono()
  .post(
    '/recipe/totp/device/import',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: UserIdSchema,
          deviceName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['My Authy App'] }),
          ),
          skew: Schema.Number.annotate({ jsonSchemaExamples: [0] }),
          period: Schema.Number.annotate({ jsonSchemaExamples: [30] }),
          secretKey: Schema.String.annotate({
            jsonSchemaExamples: ['BSWY3DPEMOWNFUWJLDIWNDNDPONBIUFG'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/connectionuridomain',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            connectionUriDomain: Schema.String.annotate({
              jsonSchemaExamples: ['core-1234.supertokens.io:3567'],
            }),
          })
          const M1 = TenantInputSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/connectionuridomain/v2',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            connectionUriDomain: Schema.String.annotate({
              jsonSchemaExamples: ['core-1234.supertokens.io:3567'],
            }),
          })
          const M1 = TenantInputV2Schema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/multitenancy/connectionuridomain/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          connectionUriDomain: Schema.String.annotate({
            jsonSchemaExamples: ['core-1234.supertokens.io:3567'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/connectionuridomain/list',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/connectionuridomain/list/v2',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/app',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            appId: Schema.String.annotate({ jsonSchemaExamples: ['app1'] }),
          })
          const M1 = TenantInputSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/recipe/multitenancy/app/v2',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({
            appId: Schema.String.annotate({ jsonSchemaExamples: ['app1'] }),
          })
          const M1 = TenantInputV2Schema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/recipe/multitenancy/app/remove',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ appId: Schema.String.annotate({ jsonSchemaExamples: ['app1'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/app/list',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/recipe/multitenancy/app/list/v2',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          rid: Schema.optionalKey(Schema.String),
          authorization: Schema.optionalKey(Schema.String),
          'cdi-version': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
