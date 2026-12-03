import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'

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
                type({ '[string]': 'string[][]' }).describe(
                  'Map of folder type name to list of path entries',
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
          content: { 'text/plain': { schema: resolver(type('string')) } },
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
                type({
                  'entries?': type(
                    type({
                      'm?': type('string').describe('Message'),
                      't?': type('number').describe('Timestamp'),
                    }),
                  ).array(),
                  'size?': type({ 'cols?': 'number.integer', 'rows?': 'number.integer' }),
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
      type({
        clientId: type('string').describe('WebSocket client ID'),
        enabled: type('boolean').describe('Enable or disable log streaming for this client'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
