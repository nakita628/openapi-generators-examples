import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const dnsHandler = new Hono()
  .get(
    '/dns/blocking',
    describeRoute({
      summary: 'Get current blocking status',
      tags: ['DNS control'],
      operationId: 'get_blocking',
      description:
        'The property `timer` may contain additional details concerning a temporary en-/disabling.\nIt is `null` when no timer is active (the current status is permanent).\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.Struct({
                      blocking: Schema.optionalKey(
                        Schema.Literals(['enabled', 'disabled', 'failed', 'unknown']).annotate({
                          description: 'Blocking status',
                          jsonSchemaExamples: ['enabled'],
                        }),
                      ),
                    })
                    const M1 = Schema.suspend(
                      () => Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1,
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
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/dns/blocking',
    describeRoute({
      summary: 'Change current blocking status',
      tags: ['DNS control'],
      operationId: 'set_blocking',
      description:
        'Change the current blocking mode by setting `blocking` to the desired value.\nThe optional `timer` object may used to set a timer. Once this timer elapsed, the opposite blocking mode is automatically set.\nFor instance, you can request `{blocking: false, timer: 60}` to disable Pi-hole for one minute.\nBlocking will be automatically resumed afterwards.\n\nYou can terminate a possibly running timer by setting `timer` to `null` (the set mode becomes permanent).\n',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  (() => {
                    const M0 = Schema.suspend(
                      () => Paths1dns1blockingGetResponses200ContentApplication1jsonSchemaAllOf0,
                    )
                    const M1 = Schema.suspend(
                      () => Paths1dns1blockingPostRequestBodyContentApplication1jsonSchemaAllOf1,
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
                    const M0 = Schema.Union([
                      Schema.Struct({
                        error: Schema.optionalKey(
                          Schema.Struct({
                            key: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Machine-readable error type',
                                jsonSchemaExamples: ['bad_request'],
                              }),
                            ),
                            message: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Human-readable error message',
                                jsonSchemaExamples: ['Invalid request body data (no valid JSON)'],
                              }),
                            ),
                            hint: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Additional data (if available)',
                                jsonSchemaExamples: [null],
                              }),
                            ),
                          }),
                        ),
                      }).annotate({ description: 'No JSON payload found' }),
                      Schema.Struct({
                        error: Schema.optionalKey(
                          Schema.Struct({
                            key: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Machine-readable error type',
                                jsonSchemaExamples: ['body_error'],
                              }),
                            ),
                            message: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'Human-readable error message',
                                jsonSchemaExamples: ['No \\"blocking\\" boolean in body data'],
                              }),
                            ),
                            hint: Schema.optionalKey(
                              Schema.NullOr(Schema.String).annotate({
                                description: 'Additional data (if available)',
                                jsonSchemaExamples: [null],
                              }),
                            ),
                          }),
                        ),
                      }).annotate({ description: 'Item to be modified is missing' }),
                    ])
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ...Schema.Struct({
            blocking: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({ description: 'Blocking status', jsonSchemaExamples: [true] }),
          }).fields,
          ...Schema.Struct({
            timer: Schema.optionalKey(
              Schema.NullOr(Schema.Number).annotate({
                description: 'Remaining seconds until blocking mode is automatically changed',
                jsonSchemaExamples: [15],
              }),
            ),
          }).fields,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
