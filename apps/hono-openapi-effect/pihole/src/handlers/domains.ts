import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const domainsHandler = new Hono()
  .get(
    '/domains/:type/:kind/:domain',
    describeRoute({ operationId: 'get_domain' }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/domains/:type/:kind/:domain',
    describeRoute({
      summary: 'Replace domain',
      tags: ['Domain management'],
      operationId: 'replace_domain',
      description:
        'Items may be updated by replacing them. `{type}`, `{kind}`, and `{domain}` are required.\n\nEnsure to send all the required parameters (such as `comment`) to ensure these properties are retained.\nThe read-only fields `id` and `date_added` are preserved, `date_modified` is automatically updated on success.\n\nYou can move existing domains to another list type/kind by `PUT`ting the domain to the new destination by specifying the optional fields `type` and `kind`.\nExample:\nUse `PUT allow/exact/abc.com` with `type="deny", kind="exact"` to change `abc.com` from exact denied to exact allowed. Make sure to always specify *both* values.\n\nWhen adding/replacing a regular expression, ensure that `{domain}` is properly URI-escaped.\n',
      responses: {
        '200': {
          description: 'Created or Updated domain',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () =>
                        Paths1domains1Type1KindPostResponses201ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Schema.suspend(
                      () =>
                        Paths1domains1Type1KindPostResponses201ContentApplication1jsonSchemaAllOf1,
                    )
                    const M2 = Paths1authDeleteResponses404ContentApplication1jsonSchema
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
              examples: {
                domains: {
                  summary: 'Example domains',
                  value: {
                    domains: [
                      {
                        domain: 'allowed.com',
                        unicode: 'allowed.com',
                        type: 'allow',
                        kind: 'exact',
                        comment: null,
                        groups: [0],
                        enabled: true,
                        id: 299,
                        date_added: 1611239095,
                        date_modified: 1612163756,
                      },
                      {
                        domain: 'xn--4ca.com',
                        unicode: 'ä.com',
                        type: 'allow',
                        kind: 'regex',
                        comment: 'Some text',
                        groups: [0],
                        enabled: true,
                        id: 305,
                        date_added: 1611240635,
                        date_modified: 1611241276,
                      },
                    ],
                    took: 0.012,
                    processed: null,
                  },
                },
              },
            },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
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
              examples: {
                list_imprecise: {
                  $ref: '#/paths/~1domains~1{type}~1{kind}/post/responses/400/content/application~1json/examples/list_imprecise',
                },
                item_missing: {
                  summary: 'Domain to be modified is missing',
                  value: {
                    error: {
                      key: 'uri_error',
                      message: 'Invalid request: Specify item in URI',
                      hint: null,
                    },
                    took: 0.003,
                  },
                },
                no_payload: {
                  $ref: '#/paths/~1domains:batchDelete/post/responses/400/content/application~1json/examples/no_payload',
                },
                duplicate: {
                  $ref: '#/paths/~1domains~1{type}~1{kind}/post/responses/400/content/application~1json/examples/duplicate',
                },
                invalid_regex: {
                  $ref: '#/paths/~1domains~1{type}~1{kind}/post/responses/400/content/application~1json/examples/invalid_regex',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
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
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = (() => {
            const M0 = Schema.Struct({
              type: Schema.optionalKey(
                Schema.Literals(['allow', 'deny']).annotate({
                  description: 'String specifying domain type',
                  jsonSchemaExamples: ['allow'],
                }),
              ),
            })
            const M1 = Schema.Struct({
              kind: Schema.optionalKey(
                Schema.Literals(['exact', 'regex']).annotate({
                  description: 'String specifying domain kind',
                  jsonSchemaExamples: ['exact'],
                }),
              ),
            })
            const M2 = Schema.suspend(
              () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1,
            )
            const M3 = Schema.suspend(
              () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2,
            )
            const M4 = Schema.suspend(
              () => Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3,
            )
            const isAll = (
              input: unknown,
            ): input is typeof M0.Type &
              typeof M1.Type &
              typeof M2.Type &
              typeof M3.Type &
              typeof M4.Type =>
              Schema.is(M0)(input) &&
              Schema.is(M1)(input) &&
              Schema.is(M2)(input) &&
              Schema.is(M3)(input) &&
              Schema.is(M4)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                    Schema.decodeUnknownEffect(M2)(input),
                    Schema.decodeUnknownEffect(M3)(input),
                    Schema.decodeUnknownEffect(M4)(input),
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
          })()
          const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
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
  .delete(
    '/domains/:type/:kind/:domain',
    describeRoute({
      summary: 'Delete domain',
      tags: ['Domain management'],
      operationId: 'delete_domain',
      description: '*Note:* There will be no content on success.\n',
      responses: {
        '204': { description: 'Item deleted' },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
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
              examples: {
                list_imprecise: {
                  $ref: '#/paths/~1domains~1{type}~1{kind}/post/responses/400/content/application~1json/examples/list_imprecise',
                },
                item_missing: {
                  $ref: '#/paths/~1domains~1{type}~1{kind}~1{domain}/put/responses/400/content/application~1json/examples/item_missing',
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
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
        },
        '404': {
          description: 'Item not found',
          content: {
            'application/json': {
              schema: {
                $ref: '#/paths/~1auth/delete/responses/404/content/application~1json/schema',
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:type/:kind',
    describeRoute({ operationId: 'get_type_kind_domains' }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.Literals(['exact', 'regex']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/domains/:type/:kind',
    describeRoute({
      summary: 'Add new domain',
      tags: ['Domain management'],
      operationId: 'add_domain',
      description:
        'Creates a new domain in the `domains` object. This may be either an exact domain or a regex, depending on `{kind}`.\nBoth `{type}` and `{kind}` are mandatory for this endpoint.\nThe `{domain}` itself is specified in the request body (POST JSON).\n\nOn success, a new resource is created at `/domains/{type}/{kind}/{domain}`.\n\nThe `database_error` with message `The item is already present` error indicates that the same entry (`domain`, `type`, `kind`) already exists.\n\nWhen adding a regular expression, ensure the request body is properly JSON-escaped.\n',
      responses: {
        '201': {
          description: 'Created domain',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      domains: Schema.optionalKey(
                        Schema.Array(
                          (() => {
                            const M0 = Schema.Struct({
                              domain: Schema.optionalKey(
                                Schema.suspend(
                                  () =>
                                    Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesDomainOneOf0,
                                ),
                              ),
                            })
                            const M1 = Schema.Struct({
                              unicode: Schema.optionalKey(
                                Schema.String.annotate({
                                  description:
                                    'Unicode domain (may be different from `domain` if punycode-encoding is used)',
                                  jsonSchemaExamples: ['äbc.com'],
                                }),
                              ),
                            })
                            const M2 = Schema.suspend(
                              () =>
                                Paths1domains1Type1Kind1DomainPutRequestBodyContentApplication1jsonSchemaAllOf0AllOf0,
                            )
                            const M3 = Schema.suspend(
                              () =>
                                Paths1domains1Type1Kind1DomainPutRequestBodyContentApplication1jsonSchemaAllOf0AllOf1,
                            )
                            const M4 = Schema.suspend(
                              () =>
                                Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf1,
                            )
                            const M5 = Schema.suspend(
                              () =>
                                Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf2,
                            )
                            const M6 = Schema.suspend(
                              () =>
                                Paths1domains1Type1KindPostRequestBodyContentApplication1jsonSchemaAllOf3,
                            )
                            const M7 = Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Database ID',
                                  readOnly: true,
                                }),
                              ),
                              date_added: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Unix timestamp of domain addition',
                                  readOnly: true,
                                }),
                              ),
                              date_modified: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Unix timestamp of last domain modification',
                                  readOnly: true,
                                }),
                              ),
                            })
                            const isAll = (
                              input: unknown,
                            ): input is typeof M0.Type &
                              typeof M1.Type &
                              typeof M2.Type &
                              typeof M3.Type &
                              typeof M4.Type &
                              typeof M5.Type &
                              typeof M6.Type &
                              typeof M7.Type =>
                              Schema.is(M0)(input) &&
                              Schema.is(M1)(input) &&
                              Schema.is(M2)(input) &&
                              Schema.is(M3)(input) &&
                              Schema.is(M4)(input) &&
                              Schema.is(M5)(input) &&
                              Schema.is(M6)(input) &&
                              Schema.is(M7)(input)
                            return Schema.Unknown.pipe(
                              Schema.decodeTo(Schema.declare(isAll), {
                                decode: SchemaGetter.transformEffect((input) =>
                                  Effect.all([
                                    Schema.decodeUnknownEffect(M0)(input),
                                    Schema.decodeUnknownEffect(M1)(input),
                                    Schema.decodeUnknownEffect(M2)(input),
                                    Schema.decodeUnknownEffect(M3)(input),
                                    Schema.decodeUnknownEffect(M4)(input),
                                    Schema.decodeUnknownEffect(M5)(input),
                                    Schema.decodeUnknownEffect(M6)(input),
                                    Schema.decodeUnknownEffect(M7)(input),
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
                                        : Effect.fail(
                                            new SchemaIssue.InvalidValue(undefined, merged),
                                          )
                                    }),
                                  ),
                                ),
                                encode: SchemaGetter.passthrough({ strict: false }),
                              }),
                            )
                          })(),
                        ).annotate({ description: 'Array of domains' }),
                      ),
                    })
                    const M1 = Schema.Struct({
                      processed: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Struct({
                            success: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  item: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Domain that was added to the database',
                                    }),
                                  ),
                                }),
                              ).annotate({
                                description:
                                  'Array of domains that were successfully added to the database.\n',
                              }),
                            ),
                            errors: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  item: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'Domain that could not be added to the database',
                                    }),
                                  ),
                                  error: Schema.optionalKey(
                                    Schema.String.annotate({ description: 'Error message' }),
                                  ),
                                }),
                              ).annotate({
                                description: 'Array of errors that occurred during processing.\n',
                              }),
                            ),
                          }),
                        ).annotate({
                          description:
                            'Object containing the number of domains that were successfully\nadded to the database and the number of domains that could not be\nadded to the database.\n',
                          jsonSchemaExamples: [
                            {
                              success: [{ item: 'example.com' }, { item: 'example3.com' }],
                              errors: [
                                { item: 'example2.com', error: 'The item is already present' },
                              ],
                            },
                          ],
                        }),
                      ),
                    })
                    const M2 = Paths1authDeleteResponses404ContentApplication1jsonSchema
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
          headers: { Location: { $ref: '#/paths/~1lists/post/responses/201/headers/Location' } },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1listsPostResponses400ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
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
              examples: {
                list_imprecise: {
                  summary: 'List not specified precisely enough',
                  value: {
                    error: {
                      key: 'uri_error',
                      message: 'Invalid request: Specify list to modify more precisely',
                      hint: null,
                    },
                    took: 0.003,
                  },
                },
                no_payload: {
                  $ref: '#/paths/~1domains:batchDelete/post/responses/400/content/application~1json/examples/no_payload',
                },
                duplicate: {
                  summary: 'Database error',
                  value: {
                    error: {
                      key: 'database_error',
                      message: 'Could not add to gravity database',
                      hint: 'The item is already present',
                    },
                    took: 0.003,
                  },
                },
                invalid_regex: {
                  summary: 'Invalid regex rejected',
                  value: {
                    error: {
                      key: 'regex_error',
                      message: 'Regex validation failed',
                      hint: "Missing ']'",
                    },
                    took: 0.003,
                  },
                },
              },
            },
          },
        },
        '401': {
          description: 'Unauthorized',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1paddGetResponses401ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Paths1authDeleteResponses404ContentApplication1jsonSchema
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
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ kind: Schema.Literals(['exact', 'regex']) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            domain: Schema.optionalKey(
              Schema.Union([
                Schema.String.annotate({
                  description: 'Domain',
                  jsonSchemaExamples: ['testdomain.com'],
                }),
                Schema.Array(Schema.String).annotate({
                  description: 'array of domains',
                  jsonSchemaExamples: [['testdomain.com', 'otherdomain.de']],
                }),
              ]),
            ),
          }).fields,
          ...Schema.Struct({
            comment: Schema.NullOr(Schema.String)
              .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
              .annotate({
                description: 'User-provided free-text comment for this domain',
                jsonSchemaExamples: ['Some comment describing this domain'],
              }),
          }).fields,
          ...Schema.Struct({
            groups: Schema.optionalKey(
              Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
                description: 'Array of group IDs',
              }),
            ),
          }).fields,
          ...Schema.Struct({
            enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
              { description: 'Status of domain' },
            ),
          }).fields,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/domains/:type',
    describeRoute({ operationId: 'get_type_domains' }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['allow', 'deny']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/domains', describeRoute({ operationId: 'get_domains' }), (c) => { throw new Error('Not implemented') })
