import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CancellationPolicySchema,
  CancellationRequestSchema,
  NetworkServiceSchema,
  NetworkServiceChangeRequestSchema,
  NetworkServiceRequestSchema,
  NetworkServiceRequestPartialSchema,
  ProblemResponseSchema,
} from '../components'

export const networkServicesHandler = new Hono()
  .get(
    '/network-services',
    describeRoute({
      description: 'List available `NetworkService`s.',
      operationId: 'network_services_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(NetworkServiceSchema))),
            },
          },
          description: 'List of: Polymorphic Network Services',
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
      tags: ['network-services'],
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
          consuming_account: Schema.optionalKey(Schema.String),
          external_ref: Schema.optionalKey(Schema.String),
          type: Schema.optionalKey(
            Schema.Literals(['exchange_lan', 'p2p_vc', 'p2mp_vc', 'mp2mp_vc', 'cloud_vc']),
          ),
          pop: Schema.optionalKey(Schema.String),
          product_offering: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-services',
    describeRoute({
      description: 'Create a new network service',
      operationId: 'network_services_create',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NetworkServiceSchema)),
            },
          },
          description: 'Polymorphic Network Services',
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
      tags: ['network-services'],
    }),
    validator('json', Schema.toStandardSchemaV1(NetworkServiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id',
    describeRoute({
      description: 'Get a specific `network-service` by id.',
      operationId: 'network_services_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NetworkServiceSchema)),
            },
          },
          description: 'Polymorphic Network Services',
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
      tags: ['network-services'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/network-services/:id',
    describeRoute({
      description: 'Update a network service',
      operationId: 'network_services_update',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NetworkServiceSchema)),
            },
          },
          description: 'Polymorphic Network Services',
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
      tags: ['network-services'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    validator('json', Schema.toStandardSchemaV1(NetworkServiceRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-services/:id',
    describeRoute({
      description:
        'Request decomissioning of the network service.\n\nThe network service will enter the state of\n`decommission_requested`. The request will\ncascade to related network service and feature\nconfigs.\n\nAn *optional request body* can be provided to request\na specific service termination date.\n\nIf no date is given in the request body, it is assumed to\nbe the earliest possible date.\n\nPossible values for `decommission_at` can be queried\nthrough the `network_service_cancellation_policy_read`\noperation.\n\nThe response will contain the dates on which the\nchanges will be effected.',
      operationId: 'network_services_destroy',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NetworkServiceSchema)),
            },
          },
          description: 'Polymorphic Network Services',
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
                          jsonSchemaExamples: [
                            'Requested cancellation date outside of notice period.',
                          ],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literals([
                          'https://errors.ix-api.net/v2/cancellation-policy-error.html',
                          'https://errors.ix-api.net/v2/unable-to-fulfill.html',
                        ]),
                      ),
                    })
                    const M2 = Schema.Struct({
                      charged_until: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({
                          description:
                            'The date until the service is payed for.\nTypically `≥ decommission_at`.',
                        }),
                      ),
                      decommission_at: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                          ),
                        ).annotate({
                          description:
                            'This field denotes the first possible cancellation\ndate of the service.\n\nSee the service `cancellation-policy` for details.',
                        }),
                      ),
                    })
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
          description: 'CancellationPolicyError',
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
      tags: ['network-services'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    validator('json', Schema.toStandardSchemaV1(CancellationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/network-services/:id',
    describeRoute({
      description: 'Partially update a network service',
      operationId: 'network_services_partial_update',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NetworkServiceSchema)),
            },
          },
          description: 'Polymorphic Network Services',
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
      tags: ['network-services'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    validator('json', Schema.toStandardSchemaV1(NetworkServiceRequestPartialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id/cancellation-policy',
    describeRoute({
      description:
        'The cancellation-policy can be queried to answer\nthe questions:\n\nIf I cancel my service, *when will it be technically\ndecommissioned*?\nIf I cancel my service, *until what date will I be charged*?\n\nWhen the query parameter `decommision_at` is not provided\nit will provide the first possible cancellation date\nand charge period if cancelled at above date.\n\nThe granularity of the date field is a day, the start and end\nof which are to be interpreted by the IXP (some may use UTC,\nsome may use their local time zone).',
      operationId: 'network_service_cancellation_policy_read',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CancellationPolicySchema)),
            },
          },
          description: 'Cancellation Policy',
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
      tags: ['network-services'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ decommission_at: Schema.optionalKey(Schema.String) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/network-services/:id/change-request',
    describeRoute({
      description: 'Get the change request.',
      operationId: 'network_service_change_request_read',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NetworkServiceChangeRequestSchema)),
            },
          },
          description: 'NetworkServiceChangeRequest',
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
      tags: ['network-services'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/network-services/:id/change-request',
    describeRoute({
      description:
        "Request a change to the network service.\n\nA participant in a network service of type\n`p2p_vc` can issue a change request, expressing a\ndesired change in the capacity.\nThe change is accepted when all sides have configured\nthe network service configs with the new bandwidth.\nThese changes can sometimes require a change of the\nproduct offering.\nThe product offering may only differ in regards to\nbandwidth.\n\nThe network service will change it's state from `production`\ninto `production_change_pending`.\n\nOnly one change request may be issued at a time.",
      operationId: 'network-service-change-request_create',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NetworkServiceChangeRequestSchema)),
            },
          },
          description: 'NetworkServiceChangeRequest',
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
      tags: ['network-services'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    validator('json', Schema.toStandardSchemaV1(NetworkServiceChangeRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/network-services/:id/change-request',
    describeRoute({
      description: 'Retract or reject a change to the network service.',
      operationId: 'network_service_change_request_destroy',
      responses: {
        '202': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(NetworkServiceChangeRequestSchema)),
            },
          },
          description: 'NetworkServiceChangeRequest',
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
                          jsonSchemaExamples: ['Unable to fulfill your request.'],
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.Literal('https://errors.ix-api.net/v2/unable-to-fulfill.html'),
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
          description: 'UnableToFulfill',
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
      tags: ['network-services'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
