import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'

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
                v.pipe(
                  v.record(v.string(), v.array(v.array(v.string()))),
                  v.description('Map of folder type name to list of path entries'),
                ),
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
          content: { 'text/plain': { schema: resolver(v.string()) } },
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
                v.partial(
                  v.object({
                    entries: v.array(
                      v.partial(
                        v.object({
                          m: v.pipe(v.string(), v.description('Message')),
                          t: v.pipe(v.number(), v.description('Timestamp')),
                        }),
                      ),
                    ),
                    size: v.partial(
                      v.object({
                        cols: v.pipe(v.number(), v.integer()),
                        rows: v.pipe(v.number(), v.integer()),
                      }),
                    ),
                  }),
                ),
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
      v.object({
        clientId: v.pipe(v.string(), v.description('WebSocket client ID')),
        enabled: v.pipe(
          v.boolean(),
          v.description('Enable or disable log streaming for this client'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
