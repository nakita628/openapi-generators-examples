import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const interactHandler = new Hono()
  .get(
    '/interact',
    describeRoute({
      summary: 'List interact sessions',
      operationId: 'listBrowserSessions',
      tags: ['Interact'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'List of interact sessions',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    sessions: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          id: Schema.optionalKey(Schema.String),
                          status: Schema.optionalKey(Schema.Literals(['active', 'destroyed'])),
                          cdpUrl: Schema.optionalKey(Schema.String),
                          liveViewUrl: Schema.optionalKey(Schema.String),
                          interactiveLiveViewUrl: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'URL to interact with the interact session in real time (click, type, scroll)',
                            }),
                          ),
                          streamWebView: Schema.optionalKey(Schema.Boolean),
                          createdAt: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                          lastActivity: Schema.optionalKey(
                            Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ),
                          ),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Payment required to access this resource.'],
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
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ status: Schema.optionalKey(Schema.Literals(['active', 'destroyed'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/interact',
    describeRoute({
      summary: 'Create an interact session',
      operationId: 'createBrowserSession',
      tags: ['Interact'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Interact session created successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The unique session identifier' }),
                    ),
                    cdpUrl: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'WebSocket URL for Chrome DevTools Protocol access',
                      }),
                    ),
                    liveViewUrl: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'URL to view the interact session in real time',
                      }),
                    ),
                    interactiveLiveViewUrl: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'URL to interact with the interact session in real time (click, type, scroll)',
                      }),
                    ),
                    expiresAt: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({ description: 'When the session will expire based on TTL' }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Payment required to access this resource.'],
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
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ttl: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(30),
            Schema.isLessThanOrEqualTo(3600),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
            .annotate({ description: 'Total time-to-live in seconds for the interact session' }),
          activityTtl: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(10),
              Schema.isLessThanOrEqualTo(3600),
            ).annotate({
              description: 'Time in seconds before the session is destroyed due to inactivity',
            }),
          ),
          streamWebView: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({ description: 'Whether to stream a live view of the browser' }),
          blockAds: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
          }),
          profile: Schema.Struct({
            name: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description: 'A name for the profile. Sessions with the same name share storage.',
            }),
            saveChanges: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(true)),
            ).annotate({
              description:
                'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
            }),
          }).annotate({
            description:
              'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
          }),
          location: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                country: Schema.String.annotate({
                  description:
                    'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
                  jsonSchemaExamples: ['GB'],
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['country'].includes(key)),
                ),
              )
              .annotate({
                description:
                  "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
              }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/interact/:sessionId/execute',
    describeRoute({
      summary: 'Execute code in an interact session',
      operationId: 'executeBrowserCode',
      tags: ['Interact'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Code executed successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    stdout: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Standard output from the code execution',
                      }),
                    ),
                    result: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Standard output (alias for stdout)',
                      }),
                    ),
                    stderr: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Standard error output from the code execution',
                      }),
                    ),
                    exitCode: Schema.optionalKey(
                      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
                        description: 'Exit code of the executed process',
                      }),
                    ),
                    killed: Schema.optionalKey(
                      Schema.Boolean.annotate({
                        description: 'Whether the process was killed due to timeout',
                      }),
                    ),
                    error: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'Error message if the code raised an exception',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Payment required to access this resource.'],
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          code: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100000, {
              expected: 'a string of at most 100000 characters',
            }),
          ).annotate({ description: 'Code to execute in the browser sandbox' }),
          language: Schema.Literals(['python', 'node', 'bash'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('node')))
            .annotate({
              description:
                'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
            }),
          timeout: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(300),
            ).annotate({ description: 'Execution timeout in seconds' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/interact/:sessionId',
    describeRoute({
      summary: 'Delete an interact session',
      operationId: 'deleteBrowserSession',
      tags: ['Interact'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Interact session deleted successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    sessionDurationMs: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description: 'Total session duration in milliseconds',
                      }),
                    ),
                    creditsBilled: Schema.optionalKey(
                      Schema.Number.annotate({
                        description: 'Number of credits billed for the session',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Payment required to access this resource.'],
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
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
