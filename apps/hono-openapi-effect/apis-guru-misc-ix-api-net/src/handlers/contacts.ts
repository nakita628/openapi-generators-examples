import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ContactSchema,
  ContactRequestSchema,
  ContactRequestPartialSchema,
  ProblemResponseSchema,
} from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
    describeRoute({
      description: 'List available contacts managed by the authorized account.',
      operationId: 'contacts_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ContactSchema))),
            },
          },
          description: 'List of: Contact',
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
      tags: ['contacts'],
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
          managing_account: Schema.optionalKey(Schema.String),
          consuming_account: Schema.optionalKey(Schema.String),
          external_ref: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/contacts',
    describeRoute({
      description: 'Create a new contact.',
      operationId: 'contacts_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContactSchema)) },
          },
          description: 'Contact',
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
      tags: ['contacts'],
    }),
    validator('json', Schema.toStandardSchemaV1(ContactRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:id',
    describeRoute({
      description: "Get a contact by it's id",
      operationId: 'contacts_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContactSchema)) },
          },
          description: 'Contact',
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
      tags: ['contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/contacts/:id',
    describeRoute({
      description: 'Update a contact',
      operationId: 'contacts_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContactSchema)) },
          },
          description: 'Contact',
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
      tags: ['contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ContactRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:id',
    describeRoute({
      description:
        'Remove a contact.\n\nPlease note, that a contact can only be removed if\nit is not longer in use in a network service or config\nthrough a role assignment.',
      operationId: 'contacts_destroy',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContactSchema)) },
          },
          description: 'Contact',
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
      tags: ['contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contacts/:id',
    describeRoute({
      description: 'Update parts of a contact',
      operationId: 'contacts_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ContactSchema)) },
          },
          description: 'Contact',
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
      tags: ['contacts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.annotate({ description: '' }) })),
    ),
    validator('json', Schema.toStandardSchemaV1(ContactRequestPartialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
