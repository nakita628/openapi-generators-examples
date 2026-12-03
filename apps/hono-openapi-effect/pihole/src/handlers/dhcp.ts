import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const dhcpHandler = new Hono()
  .get(
    '/dhcp/leases',
    describeRoute({
      summary: 'Get currently active DHCP leases',
      tags: ['DHCP'],
      operationId: 'get_dhcp',
      description: 'This API hook returns the currently active DHCP leases.\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      leases: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            expires: Schema.optionalKey(
                              Schema.Number.check(Schema.isInt()).annotate({
                                description: 'Expiration time (0 = infinite lease, never expires)',
                                jsonSchemaExamples: [1675671991],
                              }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Hostname',
                                jsonSchemaExamples: ['raspberrypi'],
                              }),
                            ),
                            hwaddr: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Hardware (MAC) address',
                                jsonSchemaExamples: ['00:00:00:00:00:00'],
                              }),
                            ),
                            ip: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'IP address',
                                jsonSchemaExamples: ['192.168.2.111'],
                              }),
                            ),
                            clientid: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Client ID',
                                jsonSchemaExamples: ['00:00:00:00:00:00'],
                              }),
                            ),
                          }),
                        ).annotate({ description: 'DHCP leases' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dhcp/leases/:ip',
    describeRoute({
      summary: 'Remove DHCP lease',
      tags: ['DHCP'],
      operationId: 'delete_dhcp',
      description:
        'This API hook removes a currently active DHCP lease.\nManaging DHCP leases is only possible when the DHCP server is enabled.\n*Note:* There will be no content on success.\n',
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
                invalid_ip: {
                  summary:
                    'The ip in the URI is missing or not a valid IP address (the hint is the received ip)',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'The provided IP address is invalid',
                      hint: '192.168.2',
                    },
                    took: 0.003,
                  },
                },
                delete_failed: {
                  summary: 'The lease could not be deleted',
                  value: {
                    error: {
                      key: 'bad_request',
                      message: 'Failed to delete DHCP lease',
                      hint: 'DHCP is not enabled',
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
        '503': {
          description: 'The resolver did not remove the lease in time, the request can be repeated',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      error: Schema.optionalKey(
                        Schema.Struct({
                          key: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Machine-readable error type',
                              jsonSchemaExamples: ['service_unavailable'],
                            }),
                          ),
                          message: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Human-readable error message',
                              jsonSchemaExamples: ['Failed to delete DHCP lease'],
                            }),
                          ),
                          hint: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Further details',
                            }),
                          ),
                        }),
                      ),
                    }).annotate({ description: 'Service unavailable (temporarily, try again)' })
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
                timeout: {
                  summary: 'The resolver did not remove the lease in time',
                  value: {
                    error: {
                      key: 'service_unavailable',
                      message: 'Failed to delete DHCP lease',
                      hint: 'timed out waiting for the resolver to remove the lease',
                    },
                    took: 5.002,
                  },
                },
              },
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ ip: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
