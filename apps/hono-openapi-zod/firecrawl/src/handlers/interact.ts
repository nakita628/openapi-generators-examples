import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z.object({
                  success: z.boolean().exactOptional(),
                  sessions: z
                    .array(
                      z.object({
                        id: z.string().exactOptional(),
                        status: z.enum(['active', 'destroyed']).exactOptional(),
                        cdpUrl: z.string().exactOptional(),
                        liveViewUrl: z.string().exactOptional(),
                        interactiveLiveViewUrl: z
                          .string()
                          .meta({
                            description:
                              'URL to interact with the interact session in real time (click, type, scroll)',
                          })
                          .exactOptional(),
                        streamWebView: z.boolean().exactOptional(),
                        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
                        lastActivity: z.iso.datetime({ offset: true }).exactOptional(),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('query', z.object({ status: z.enum(['active', 'destroyed']).exactOptional() })),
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
                z.object({
                  success: z.boolean().exactOptional(),
                  id: z
                    .string()
                    .meta({ description: 'The unique session identifier' })
                    .exactOptional(),
                  cdpUrl: z
                    .string()
                    .meta({ description: 'WebSocket URL for Chrome DevTools Protocol access' })
                    .exactOptional(),
                  liveViewUrl: z
                    .string()
                    .meta({ description: 'URL to view the interact session in real time' })
                    .exactOptional(),
                  interactiveLiveViewUrl: z
                    .string()
                    .meta({
                      description:
                        'URL to interact with the interact session in real time (click, type, scroll)',
                    })
                    .exactOptional(),
                  expiresAt: z.iso
                    .datetime({ offset: true })
                    .meta({ description: 'When the session will expire based on TTL' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
        ttl: z
          .int()
          .min(30)
          .max(3600)
          .default(300)
          .meta({ description: 'Total time-to-live in seconds for the interact session' })
          .exactOptional(),
        activityTtl: z
          .int()
          .min(10)
          .max(3600)
          .meta({
            description: 'Time in seconds before the session is destroyed due to inactivity',
          })
          .exactOptional(),
        streamWebView: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to stream a live view of the browser' })
          .exactOptional(),
        blockAds: z
          .boolean()
          .default(true)
          .meta({
            description:
              "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
          })
          .exactOptional(),
        profile: z
          .object({
            name: z
              .string()
              .min(1)
              .max(128)
              .meta({
                description: 'A name for the profile. Sessions with the same name share storage.',
              }),
            saveChanges: z
              .boolean()
              .default(true)
              .meta({
                description:
                  'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
          })
          .exactOptional(),
        location: z
          .strictObject({
            country: z
              .string()
              .meta({
                description:
                  'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
                examples: ['GB'],
              }),
          })
          .meta({
            description:
              "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
          })
          .exactOptional(),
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
                z.object({
                  success: z.boolean().exactOptional(),
                  stdout: z
                    .string()
                    .nullable()
                    .meta({ description: 'Standard output from the code execution' })
                    .exactOptional(),
                  result: z
                    .string()
                    .nullable()
                    .meta({ description: 'Standard output (alias for stdout)' })
                    .exactOptional(),
                  stderr: z
                    .string()
                    .nullable()
                    .meta({ description: 'Standard error output from the code execution' })
                    .exactOptional(),
                  exitCode: z
                    .int()
                    .nullable()
                    .meta({ description: 'Exit code of the executed process' })
                    .exactOptional(),
                  killed: z
                    .boolean()
                    .meta({ description: 'Whether the process was killed due to timeout' })
                    .exactOptional(),
                  error: z
                    .string()
                    .nullable()
                    .meta({ description: 'Error message if the code raised an exception' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ sessionId: z.string() })),
    validator(
      'json',
      z.object({
        code: z
          .string()
          .min(1)
          .max(100000)
          .meta({ description: 'Code to execute in the browser sandbox' }),
        language: z
          .enum(['python', 'node', 'bash'])
          .default('node')
          .meta({
            description:
              'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
          })
          .exactOptional(),
        timeout: z
          .int()
          .min(1)
          .max(300)
          .meta({ description: 'Execution timeout in seconds' })
          .exactOptional(),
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
                z.object({
                  success: z.boolean().exactOptional(),
                  sessionDurationMs: z
                    .int()
                    .meta({ description: 'Total session duration in milliseconds' })
                    .exactOptional(),
                  creditsBilled: z
                    .number()
                    .meta({ description: 'Number of credits billed for the session' })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ sessionId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
