import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    sessions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String()),
                          status: Type.Optional(
                            Type.Union([Type.Literal('active'), Type.Literal('destroyed')]),
                          ),
                          cdpUrl: Type.Optional(Type.String()),
                          liveViewUrl: Type.Optional(Type.String()),
                          interactiveLiveViewUrl: Type.Optional(
                            Type.String({
                              description:
                                'URL to interact with the interact session in real time (click, type, scroll)',
                            }),
                          ),
                          streamWebView: Type.Optional(Type.Boolean()),
                          createdAt: Type.Optional(Type.String({ format: 'date-time' })),
                          lastActivity: Type.Optional(Type.String({ format: 'date-time' })),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['Payment required to access this resource.'] }),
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
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('destroyed')])),
        }),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    id: Type.Optional(
                      Type.String({ description: 'The unique session identifier' }),
                    ),
                    cdpUrl: Type.Optional(
                      Type.String({
                        description: 'WebSocket URL for Chrome DevTools Protocol access',
                      }),
                    ),
                    liveViewUrl: Type.Optional(
                      Type.String({ description: 'URL to view the interact session in real time' }),
                    ),
                    interactiveLiveViewUrl: Type.Optional(
                      Type.String({
                        description:
                          'URL to interact with the interact session in real time (click, type, scroll)',
                      }),
                    ),
                    expiresAt: Type.Optional(
                      Type.String({
                        format: 'date-time',
                        description: 'When the session will expire based on TTL',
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['Payment required to access this resource.'] }),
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
      toStandardSchemaV1(
        Type.Object({
          ttl: Type.Optional(
            Type.Integer({
              minimum: 30,
              maximum: 3600,
              description: 'Total time-to-live in seconds for the interact session',
              default: 300,
            }),
          ),
          activityTtl: Type.Optional(
            Type.Integer({
              minimum: 10,
              maximum: 3600,
              description: 'Time in seconds before the session is destroyed due to inactivity',
            }),
          ),
          streamWebView: Type.Optional(
            Type.Boolean({
              description: 'Whether to stream a live view of the browser',
              default: true,
            }),
          ),
          blockAds: Type.Optional(
            Type.Boolean({
              description:
                "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
              default: true,
            }),
          ),
          profile: Type.Optional(
            Type.Object(
              {
                name: Type.String({
                  minLength: 1,
                  maxLength: 128,
                  description: 'A name for the profile. Sessions with the same name share storage.',
                }),
                saveChanges: Type.Optional(
                  Type.Boolean({
                    description:
                      'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
                    default: true,
                  }),
                ),
              },
              {
                description:
                  'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
              },
            ),
          ),
          location: Type.Optional(
            Type.Object(
              {
                country: Type.String({
                  description:
                    'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
                  examples: ['GB'],
                }),
              },
              {
                additionalProperties: false,
                description:
                  "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
              },
            ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    stdout: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Standard output from the code execution' }),
                        Type.Null(),
                      ]),
                    ),
                    result: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'Standard output (alias for stdout)' }),
                        Type.Null(),
                      ]),
                    ),
                    stderr: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'Standard error output from the code execution',
                        }),
                        Type.Null(),
                      ]),
                    ),
                    exitCode: Type.Optional(
                      Type.Union([
                        Type.Integer({ description: 'Exit code of the executed process' }),
                        Type.Null(),
                      ]),
                    ),
                    killed: Type.Optional(
                      Type.Boolean({
                        description: 'Whether the process was killed due to timeout',
                      }),
                    ),
                    error: Type.Optional(
                      Type.Union([
                        Type.String({
                          description: 'Error message if the code raised an exception',
                        }),
                        Type.Null(),
                      ]),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['Payment required to access this resource.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sessionId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          code: Type.String({
            minLength: 1,
            maxLength: 100000,
            description: 'Code to execute in the browser sandbox',
          }),
          language: Type.Optional(
            Type.Union([Type.Literal('python'), Type.Literal('node'), Type.Literal('bash')], {
              description:
                'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
              default: 'node',
            }),
          ),
          timeout: Type.Optional(
            Type.Integer({ minimum: 1, maximum: 300, description: 'Execution timeout in seconds' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    sessionDurationMs: Type.Optional(
                      Type.Integer({ description: 'Total session duration in milliseconds' }),
                    ),
                    creditsBilled: Type.Optional(
                      Type.Number({ description: 'Number of credits billed for the session' }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['Payment required to access this resource.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ sessionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
