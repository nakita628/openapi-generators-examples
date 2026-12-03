import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const listsHandler = new Hono()
  .get(
    '/lists/:list',
    describeRoute({
      summary: 'Get lists',
      tags: ['List management'],
      operationId: 'get_lists',
      description:
        '`{list}` is optional. Specifying it will result in only the requested list being returned.\n\nValid combinations are:\n- `/api/lists` (all lists)\n- `/api/lists/my_list` (list identical to `my_list`)\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0,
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
                lists: {
                  $ref: '#/paths/~1lists/get/responses/200/content/application~1json/examples/lists',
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ list: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/lists/:list',
    describeRoute({
      summary: 'Replace list',
      tags: ['List management'],
      operationId: 'replace_lists',
      description:
        'Items may be updated by replacing them. `{list}` and `{listtype}` are required.\n\nEnsure to send all the required parameters (such as `comment`) to ensure these properties are retained.\nThe read-only fields `id` and `date_added` are preserved, `date_modified` is automatically updated on success.\n',
      responses: {
        '200': {
          description: 'Created or Updated Item',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Schema.suspend(
                      () => Paths1listsPostResponses201ContentApplication1jsonSchemaAllOf1,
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
                item_missing: {
                  summary: 'List to be modified is missing',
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
                  $ref: '#/paths/~1lists/post/responses/400/content/application~1json/examples/no_payload',
                },
                duplicate: {
                  $ref: '#/paths/~1lists/post/responses/400/content/application~1json/examples/duplicate',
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
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.suspend(
            () => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1,
          )
          const M1 = Schema.Struct({
            type: Schema.optionalKey(
              Schema.Literals(['allow', 'block']).annotate({
                description: 'Type of list',
                jsonSchemaExamples: ['block'],
              }),
            ),
          })
          const M2 = Schema.suspend(
            () => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2,
          )
          const M3 = Schema.suspend(
            () => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3,
          )
          const isAll = (
            input: unknown,
          ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
            Schema.is(M0)(input) &&
            Schema.is(M1)(input) &&
            Schema.is(M2)(input) &&
            Schema.is(M3)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                  Schema.decodeUnknownEffect(M2)(input),
                  Schema.decodeUnknownEffect(M3)(input),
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
    '/lists/:list',
    describeRoute({
      summary: 'Delete list',
      tags: ['List management'],
      operationId: 'delete_lists',
      description:
        '`{list}` and `{listtype}` are required.\n*Note:* There will be no content on success.\n',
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
                item_missing: {
                  $ref: '#/paths/~1lists~1{list}/put/responses/400/content/application~1json/examples/item_missing',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/lists',
    describeRoute({
      summary: 'List all lists',
      tags: ['List management'],
      operationId: 'list_lists',
      description:
        'Returns the full list of subscribed lists configured on your Pi-hole.\n\nThis is the collection form of `GET /api/lists/{list}` (see `get_lists`)\nand returns the same array schema without requiring a `{list}` path parameter.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      lists: Schema.optionalKey(
                        Schema.Array(
                          (() => {
                            const M0 = Schema.Struct({
                              address: Schema.optionalKey(
                                Schema.suspend(
                                  () =>
                                    Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf0PropertiesAddressOneOf0,
                                ),
                              ),
                            })
                            const M1 = Schema.suspend(
                              () =>
                                Paths1lists1ListPutRequestBodyContentApplication1jsonSchemaAllOf1,
                            )
                            const M2 = Schema.suspend(
                              () => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf1,
                            )
                            const M3 = Schema.suspend(
                              () => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf2,
                            )
                            const M4 = Schema.suspend(
                              () => Paths1listsPostRequestBodyContentApplication1jsonSchemaAllOf3,
                            )
                            const M5 = Schema.Struct({
                              id: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Database ID',
                                  jsonSchemaExamples: [1],
                                  readOnly: true,
                                }),
                              ),
                              date_added: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Unix timestamp of item addition',
                                  jsonSchemaExamples: [1611239095],
                                  readOnly: true,
                                }),
                              ),
                              date_modified: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Unix timestamp of last item modification',
                                  jsonSchemaExamples: [1611239099],
                                  readOnly: true,
                                }),
                              ),
                              date_updated: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Unix timestamp of last update of list content',
                                  jsonSchemaExamples: [1608435667],
                                  readOnly: true,
                                }),
                              ),
                              number: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of VALID domains on this list',
                                  jsonSchemaExamples: [20566],
                                  readOnly: true,
                                }),
                              ),
                              invalid_domains: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of INVALID domains on this list',
                                  jsonSchemaExamples: [0],
                                  readOnly: true,
                                }),
                              ),
                              abp_entries: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'Number of ABP entries on this list',
                                  jsonSchemaExamples: [0],
                                  readOnly: true,
                                }),
                              ),
                              status: Schema.optionalKey(
                                Schema.Number.check(Schema.isInt()).annotate({
                                  description: 'List status',
                                  jsonSchemaExamples: [2],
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
                              typeof M5.Type =>
                              Schema.is(M0)(input) &&
                              Schema.is(M1)(input) &&
                              Schema.is(M2)(input) &&
                              Schema.is(M3)(input) &&
                              Schema.is(M4)(input) &&
                              Schema.is(M5)(input)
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
                        ).annotate({ description: 'Array of lists' }),
                      ),
                    })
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
                lists: {
                  value: {
                    lists: [
                      {
                        address: 'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts',
                        comment: 'Migrated from /etc/pihole/adlists.list',
                        groups: [0],
                        enabled: true,
                        id: 1,
                        date_added: 1594670974,
                        date_modified: 1595279300,
                      },
                      {
                        address: 'https://mirror1.malwaredomains.com/files/justdomains',
                        comment: 'Migrated from /etc/pihole/adlists.list',
                        groups: [0],
                        enabled: true,
                        id: 2,
                        date_added: 1594670974,
                        date_modified: 1594670974,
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
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ type: Schema.optionalKey(Schema.Literals(['allow', 'block'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/lists',
    describeRoute({
      summary: 'Add new list',
      tags: ['List management'],
      operationId: 'add_list',
      description:
        'Creates a new list in the `lists` object. The `{list}` itself is specified in the request body (POST JSON).\n\nlists may be described either by their IP addresses (IPv4 and IPv6 are supported),\nIP subnets (CIDR notation, like `192.168.2.0/24`), their MAC addresses (like `12:34:56:78:9A:BC`), by their hostnames (like `localhost`), or by the interface they are connected to (prefaced with a colon, like `:eth0`).</p>\n\nNote that list recognition by IP addresses (incl. subnet ranges) is preferred over MAC address, host name or interface recognition as the two latter will only be available after some time.\nFurthermore, MAC address recognition only works for devices at most one networking hop away from your Pi-hole.\n\nOn success, a new resource is created at `/lists/{list}`.\n\nThe `database_error` with message `The item is already present` error indicates that this list already exists.\n',
      responses: {
        '201': {
          description: 'Created item',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1listsGetResponses200ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Schema.Struct({
                      processed: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Struct({
                            success: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  item: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'List that was added to the database',
                                    }),
                                  ),
                                }),
                              ).annotate({
                                description:
                                  'Array of lists that were successfully added to the database.\n',
                              }),
                            ),
                            errors: Schema.optionalKey(
                              Schema.Array(
                                Schema.Struct({
                                  item: Schema.optionalKey(
                                    Schema.String.annotate({
                                      description: 'List that could not be added to the database',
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
                            'Object containing the number of lists that were successfully\nadded to the database and the number of lists that could not be\nadded to the database.\n',
                          jsonSchemaExamples: [
                            {
                              success: [
                                {
                                  item: 'https://raw.githubusercontent.com/StevenBlack/hosts/master/hosts',
                                },
                                { item: 'https://mirror1.malwaredomains.com/files/justdomains' },
                              ],
                              errors: [
                                {
                                  item: 'https://raw.githubusercontent.com/abc/def/master/hosts',
                                  error: 'The item is already present',
                                },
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
          headers: {
            Location: { description: 'Location of created resource', schema: { type: 'string' } },
          },
        },
        '400': {
          description: 'Bad request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      error: Schema.optionalKey(
                        Schema.Struct({
                          key: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Machine-readable error type' }),
                          ),
                          message: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Human-readable error message' }),
                          ),
                          hint: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Further details',
                            }),
                          ),
                        }),
                      ),
                    }).annotate({ description: 'Bad request' })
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
                no_payload: {
                  summary: 'No JSON payload found',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'Invalid request body data (no valid JSON)',
                      hint: null,
                    },
                    took: 0.003,
                  },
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
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['allow', 'block']) })),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            address: Schema.optionalKey(
              Schema.Union([
                Schema.String.annotate({
                  description: 'Address of the list',
                  jsonSchemaExamples: ['https://hosts-file.net/ad_servers.txt'],
                }),
                Schema.Array(Schema.String).annotate({
                  description: 'array of list addresses',
                  jsonSchemaExamples: [['https://hosts-file.net/ad_servers.txt']],
                }),
              ]),
            ),
          }).fields,
          ...Schema.Struct({
            comment: Schema.NullOr(Schema.String)
              .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
              .annotate({
                description: 'User-provided free-text comment for this list',
                jsonSchemaExamples: ['Some comment for this list'],
              }),
          }).fields,
          ...Schema.Struct({
            groups: Schema.Array(Schema.Number.check(Schema.isInt()))
              .pipe(Schema.withDecodingDefault(Effect.succeed([0])))
              .annotate({ description: 'Array of group IDs' }),
          }).fields,
          ...Schema.Struct({
            enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
              { description: 'Status of domain', jsonSchemaExamples: [true] },
            ),
          }).fields,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
