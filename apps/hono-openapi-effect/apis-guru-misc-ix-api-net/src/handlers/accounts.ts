import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AccountSchema,
  AccountRequestSchema,
  AccountUpdateSchema,
  AccountUpdatePartialSchema,
  ProblemResponseSchema,
} from '../components'

export const accountsHandler = new Hono()
  .get(
    '/accounts',
    describeRoute({
      description:
        'Retrieve a list of `Account`s.\n\nThis includes all accounts the currently authorized account\nis managing and the current account itself.',
      operationId: 'accounts_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AccountSchema))),
            },
          },
          description: 'List of: Account',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [400] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: ['Some fields did not validate.'],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/validation-error.html'),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [401] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: ['Authentication Credentials Invalid'],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literals([
                          'https://errors.ix-api.net/v2/authentication-error.html',
                          'https://errors.ix-api.net/v2/signature-expired.html',
                        ]),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [403] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: [
                            'You do not have permission to perform this action.',
                          ],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/permission-denied.html'),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'PermissionDenied',
        },
      },
      tags: ['accounts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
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
            ).annotate({ jsonSchemaExamples: ['id1,id2,id3'] }),
          ),
          state: Schema.optionalKey(Schema.String),
          state__is_not: Schema.optionalKey(Schema.String),
          managing_account: Schema.optionalKey(Schema.String),
          billable: Schema.optionalKey(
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
              .check(Schema.isInt()),
          ),
          external_ref: Schema.optionalKey(Schema.String),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/accounts',
    describeRoute({
      description: 'Create a new account.',
      operationId: 'accounts_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
          description: 'Account',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [400] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: ['Some fields did not validate.'],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/validation-error.html'),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [401] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: ['Authentication Credentials Invalid'],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literals([
                          'https://errors.ix-api.net/v2/authentication-error.html',
                          'https://errors.ix-api.net/v2/signature-expired.html',
                        ]),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [403] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: [
                            'You do not have permission to perform this action.',
                          ],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/permission-denied.html'),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'PermissionDenied',
        },
      },
      tags: ['accounts'],
    }),
    validator('json', Schema.toStandardSchemaV1(AccountRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/accounts/:id',
    describeRoute({
      description: 'Get a single account.',
      operationId: 'accounts_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
          description: 'Account',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [401] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: ['Authentication Credentials Invalid'],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literals([
                          'https://errors.ix-api.net/v2/authentication-error.html',
                          'https://errors.ix-api.net/v2/signature-expired.html',
                        ]),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [403] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: [
                            'You do not have permission to perform this action.',
                          ],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/permission-denied.html'),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [404] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: ['Not found.'] }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/not-found.html'),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/accounts/:id',
    describeRoute({
      description: 'Update the entire account.',
      operationId: 'accounts_update',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
          description: 'Account',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [400] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: ['Some fields did not validate.'],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/validation-error.html'),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [401] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: ['Authentication Credentials Invalid'],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literals([
                          'https://errors.ix-api.net/v2/authentication-error.html',
                          'https://errors.ix-api.net/v2/signature-expired.html',
                        ]),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [403] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: [
                            'You do not have permission to perform this action.',
                          ],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/permission-denied.html'),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [404] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: ['Not found.'] }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/not-found.html'),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountUpdateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/accounts/:id',
    describeRoute({
      description:
        'Accounts can be deleted, when all services and configs\nare decommissioned or the account is not longer referenced\ne.g. as a `managing_account` or `billing_account`.\n\nDeleting an account will cascade to `contacts` and\n`role-assignments`.\n\nThe request will immediately fail, if the above preconditions\nare not met.',
      operationId: 'accounts_destroy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
          description: 'Account',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [401] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: ['Authentication Credentials Invalid'],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literals([
                          'https://errors.ix-api.net/v2/authentication-error.html',
                          'https://errors.ix-api.net/v2/signature-expired.html',
                        ]),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [403] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: [
                            'You do not have permission to perform this action.',
                          ],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/permission-denied.html'),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [404] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: ['Not found.'] }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/not-found.html'),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/accounts/:id',
    describeRoute({
      description: 'Update parts of an account.',
      operationId: 'accounts_partial_update',
      responses: {
        '202': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AccountSchema)) },
          },
          description: 'Account',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [400] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: ['Some fields did not validate.'],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/validation-error.html'),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'ValidationError',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [401] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: ['Authentication Credentials Invalid'],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literals([
                          'https://errors.ix-api.net/v2/authentication-error.html',
                          'https://errors.ix-api.net/v2/signature-expired.html',
                        ]),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'Authentication',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [403] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({
                          jsonSchemaExamples: [
                            'You do not have permission to perform this action.',
                          ],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/permission-denied.html'),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'PermissionDenied',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = ProblemResponseSchema
                    const M1 = Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: [404] }),
                      ),
                      title: Schema.optionalKey(
                        Schema.Unknown.annotate({ jsonSchemaExamples: ['Not found.'] }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/not-found.html'),
                      ),
                    })
                    const M2 = Schema.Unknown
                    const isAll = (
                      input: unknown,
                    ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
                      Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
                    return Schema.Unknown.pipe(
                      Schema.decodeTo(Schema.declare(isAll), {
                        decode: SchemaGetter.transformEffect((input) =>
                          Effect.all([
                            Schema.decodeUnknownEffect(M0)(input),
                            Schema.decodeUnknownEffect(M1)(input),
                            Schema.decodeUnknownEffect(M2)(input),
                          ]).pipe(
                            Effect.mapError((error) => error.issue),
                            Effect.flatMap((values) => {
                              const merged = values.every(
                                (value) =>
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
            },
          },
          description: 'NotFound',
        },
      },
      tags: ['accounts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    validator('json', Schema.toStandardSchemaV1(AccountUpdatePartialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
