import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

export const internalHandler = new Hono()
  .get(
    '/internal/folder_paths',
    describeRoute({
      description:
        'Returns the filesystem paths ComfyUI loads models and assets from, keyed by folder type.',
      operationId: 'getInternalFolderPaths',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z
                  .record(z.string(), z.array(z.array(z.string())))
                  .meta({ description: 'Map of folder type name to list of path entries' }),
              ),
            },
          },
          description: 'Dictionary of folder type to paths',
        },
      },
      summary: 'Get configured folder paths',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/internal/logs',
    describeRoute({
      description: 'Returns ComfyUI log entries from the in-memory log buffer.',
      operationId: 'getInternalLogs',
      responses: {
        '200': {
          content: { 'text/plain': { schema: resolver(z.string()) } },
          description: 'Log text',
        },
      },
      summary: 'Get server logs as text',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/internal/logs/raw',
    describeRoute({
      description: 'Returns the raw ComfyUI log buffer plus size metadata.',
      operationId: 'getInternalLogsRaw',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  entries: z
                    .array(
                      z.object({
                        m: z.string().meta({ description: 'Message' }).exactOptional(),
                        t: z.number().meta({ description: 'Timestamp' }).exactOptional(),
                      }),
                    )
                    .exactOptional(),
                  size: z
                    .object({ cols: z.int().exactOptional(), rows: z.int().exactOptional() })
                    .exactOptional(),
                }),
              ),
            },
          },
          description: 'Structured log data',
        },
      },
      summary: 'Get raw structured log entries',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/internal/logs/subscribe',
    describeRoute({
      description:
        'Subscribes or unsubscribes the current client from live log streaming over the WebSocket.',
      operationId: 'subscribeToLogs',
      responses: { '200': { description: 'Subscription updated' } },
      summary: 'Subscribe or unsubscribe a WebSocket client to log streaming',
    }),
    validator(
      'json',
      z.object({
        clientId: z.string().meta({ description: 'WebSocket client ID' }),
        enabled: z
          .boolean()
          .meta({ description: 'Enable or disable log streaming for this client' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
