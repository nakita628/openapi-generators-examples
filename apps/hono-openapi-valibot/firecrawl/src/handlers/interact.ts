import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.partial(
                  v.object({
                    success: v.boolean(),
                    sessions: v.array(
                      v.partial(
                        v.object({
                          id: v.string(),
                          status: v.picklist(['active', 'destroyed']),
                          cdpUrl: v.string(),
                          liveViewUrl: v.string(),
                          interactiveLiveViewUrl: v.pipe(
                            v.string(),
                            v.description(
                              'URL to interact with the interact session in real time (click, type, scroll)',
                            ),
                          ),
                          streamWebView: v.boolean(),
                          createdAt: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          lastActivity: v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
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
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Payment required to access this resource.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ status: v.picklist(['active', 'destroyed']) }))),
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
                v.partial(
                  v.object({
                    success: v.boolean(),
                    id: v.pipe(v.string(), v.description('The unique session identifier')),
                    cdpUrl: v.pipe(
                      v.string(),
                      v.description('WebSocket URL for Chrome DevTools Protocol access'),
                    ),
                    liveViewUrl: v.pipe(
                      v.string(),
                      v.description('URL to view the interact session in real time'),
                    ),
                    interactiveLiveViewUrl: v.pipe(
                      v.string(),
                      v.description(
                        'URL to interact with the interact session in real time (click, type, scroll)',
                      ),
                    ),
                    expiresAt: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description('When the session will expire based on TTL'),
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
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Payment required to access this resource.'] }),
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
      v.object({
        ttl: v.pipe(
          v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(3600)), 300),
          v.description('Total time-to-live in seconds for the interact session'),
        ),
        activityTtl: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(3600)),
            v.description('Time in seconds before the session is destroyed due to inactivity'),
          ),
        ),
        streamWebView: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether to stream a live view of the browser'),
        ),
        blockAds: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
          ),
        ),
        profile: v.optional(
          v.pipe(
            v.object({
              name: v.pipe(
                v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
                v.description('A name for the profile. Sessions with the same name share storage.'),
              ),
              saveChanges: v.pipe(
                v.optional(v.boolean(), true),
                v.description(
                  'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
                ),
              ),
            }),
            v.description(
              'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
            ),
          ),
        ),
        location: v.optional(
          v.pipe(
            v.strictObject({
              country: v.pipe(
                v.string(),
                v.description(
                  'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
                ),
                v.metadata({ examples: ['GB'] }),
              ),
            }),
            v.description(
              "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
            ),
          ),
        ),
      }),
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
                v.partial(
                  v.object({
                    success: v.boolean(),
                    stdout: v.pipe(
                      v.nullable(v.string()),
                      v.description('Standard output from the code execution'),
                    ),
                    result: v.pipe(
                      v.nullable(v.string()),
                      v.description('Standard output (alias for stdout)'),
                    ),
                    stderr: v.pipe(
                      v.nullable(v.string()),
                      v.description('Standard error output from the code execution'),
                    ),
                    exitCode: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer())),
                      v.description('Exit code of the executed process'),
                    ),
                    killed: v.pipe(
                      v.boolean(),
                      v.description('Whether the process was killed due to timeout'),
                    ),
                    error: v.pipe(
                      v.nullable(v.string()),
                      v.description('Error message if the code raised an exception'),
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
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Payment required to access this resource.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ sessionId: v.string() })),
    validator(
      'json',
      v.object({
        code: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
          v.description('Code to execute in the browser sandbox'),
        ),
        language: v.pipe(
          v.optional(v.picklist(['python', 'node', 'bash']), 'node'),
          v.description(
            'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
          ),
        ),
        timeout: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)),
            v.description('Execution timeout in seconds'),
          ),
        ),
      }),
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
                v.partial(
                  v.object({
                    success: v.boolean(),
                    sessionDurationMs: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.description('Total session duration in milliseconds'),
                    ),
                    creditsBilled: v.pipe(
                      v.number(),
                      v.description('Number of credits billed for the session'),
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
                v.partial(
                  v.object({
                    error: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Payment required to access this resource.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ sessionId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
