import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const actionHandler = new Hono()
  .get(
    '/action/:actionId',
    describeRoute({
      deprecated: true,
      summary: 'Get action result (deprecated)',
      description:
        'Retrieves the result of an asynchronous action. See [Asynchronous action documentation](/guides/platform/functions/action-functions#trigger-asynchronously) for more details.',
      responses: {
        '200': {
          description: 'The action has completed successfully (output cannot exceed 2MB)',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    'your-properties': Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The data returned by the action',
                        jsonSchemaExamples: ['The data returned by the action'],
                      }),
                    ),
                  }).annotate({ description: 'The data returned by the action' }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'No results. The action has not completed yet',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        message: Schema.optionalKey(
                          Schema.String.annotate({
                            jsonSchemaExamples: ['Action not completed yet'],
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'The action has completed with an error',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.Struct({
                        message: Schema.optionalKey(Schema.String),
                        code: Schema.optionalKey(Schema.String),
                        payload: Schema.optionalKey(Schema.Struct({})),
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ actionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/action/trigger',
    describeRoute({
      deprecated: true,
      summary: 'Trigger an action (deprecated)',
      description:
        'Legacy action execution. Use POST /connections/{connectionId}/tools/{name}/calls for new synchronous callers. Existing async callers can continue using this endpoint.',
      responses: {
        '200': {
          description: 'The result of the action.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Union([
                    Schema.Struct({
                      'your-properties': Schema.optionalKey(
                        Schema.Struct({}).annotate({
                          description: 'The data returned by the action',
                          jsonSchemaExamples: ['The data returned by the action'],
                        }),
                      ),
                    }).annotate({
                      description:
                        'The result of the legacy action when triggered synchronously (cannot exceed 2 MB).',
                    }),
                    Schema.Struct({
                      statusUrl: Schema.String.annotate({
                        description: 'URL to poll for the action result',
                        jsonSchemaExamples: ['/action/35f461d4-e681-4957-ab14-c0ae1609431d'],
                      }),
                      id: Schema.String.annotate({
                        description: 'Unique identifier for the asynchronous action',
                        jsonSchemaExamples: ['35f461d4-e681-4957-ab14-c0ae1609431d'],
                      }),
                    }).annotate({
                      description:
                        'The ID and the status URL of the action to poll for the result when triggered asynchronously.',
                    }),
                  ]),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid request',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ message: Schema.optionalKey(Schema.String) }),
                ),
              ),
            },
          },
        },
        '424': {
          description: 'Action http error',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.Struct({
                      message: Schema.String,
                      code: Schema.String,
                      payload: Schema.Struct({}),
                      upstream: Schema.optionalKey(
                        Schema.Struct({
                          status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                          headers: Schema.optionalKey(
                            Schema.StructWithRest(
                              Schema.Struct({ 'content-type': Schema.optionalKey(Schema.String) }),
                              [Schema.Record(Schema.String, Schema.Unknown)],
                            ).check(
                              Schema.makeFilter((input) =>
                                Object.entries(input).every(
                                  ([key, value]) =>
                                    !new RegExp('^x-rate').test(key) ||
                                    Schema.is(Schema.toEncoded(Schema.String))(value),
                                ),
                              ),
                            ),
                          ),
                          body: Schema.optionalKey(Schema.Unknown),
                        }),
                      ),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Action error',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.Struct({
                      message: Schema.String,
                      code: Schema.String,
                      payload: Schema.Struct({}),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'connection-id': Schema.String,
          'provider-config-key': Schema.String,
          'x-async': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          'x-max-retries': Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(5))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          action_name: Schema.String.annotate({
            description: 'The name of the action to trigger.',
          }),
          input: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: "The necessary input for your action's 'exec' function.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
