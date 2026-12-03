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
                toStandardSchemaV1(
                  Type.Record(Type.String(), Type.Array(Type.Array(Type.String())), {
                    description: 'Map of folder type name to list of path entries',
                  }),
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
          content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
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
                toStandardSchemaV1(
                  Type.Object({
                    entries: Type.Optional(
                      Type.Array(
                        Type.Object({
                          m: Type.Optional(Type.String({ description: 'Message' })),
                          t: Type.Optional(Type.Number({ description: 'Timestamp' })),
                        }),
                      ),
                    ),
                    size: Type.Optional(
                      Type.Object({
                        cols: Type.Optional(Type.Integer()),
                        rows: Type.Optional(Type.Integer()),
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
      toStandardSchemaV1(
        Type.Object({
          clientId: Type.String({ description: 'WebSocket client ID' }),
          enabled: Type.Boolean({ description: 'Enable or disable log streaming for this client' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
