import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const websocketHandler = new Hono()
  .get(
    '/websocket/attach',
    describeRoute({
      description:
        'If the nodeName query parameter is present, the request will be proxied to the underlying agent environment(endpoint).\nIf the nodeName query parameter is not specified, the request will be upgraded to the websocket protocol and\nan AttachStart operation HTTP request will be created and hijacked.\n**Access policy**: authenticated',
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Attach a websocket',
      tags: ['websocket'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          nodeName: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/websocket/exec',
    describeRoute({
      description:
        'If the nodeName query parameter is present, the request will be proxied to the underlying agent environment(endpoint).\nIf the nodeName query parameter is not specified, the request will be upgraded to the websocket protocol and\nan ExecStart operation HTTP request will be created and hijacked.',
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '409': { description: 'Conflict' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Execute a websocket',
      tags: ['websocket'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          nodeName: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/websocket/kubernetes-shell',
    describeRoute({
      description:
        'The request will be upgraded to the websocket protocol. The request will proxy input from the client to the pod via long-lived websocket connection.\n**Access policy**: authenticated',
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Invalid request' },
        '403': { description: 'Permission denied' },
        '404': { description: 'Environment not found' },
        '500': { description: 'Server error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Execute a websocket on kubectl shell pod',
      tags: ['websocket'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/websocket/pod',
    describeRoute({
      description:
        'The request will be upgraded to the websocket protocol.\n**Access policy**: authenticated',
      responses: {
        '200': { description: 'OK' },
        '400': { description: 'Bad Request' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not Found' },
        '500': { description: 'Internal Server Error' },
      },
      security: [{ ApiKeyAuth: [] }, { jwt: [] }],
      summary: 'Execute a websocket on pod',
      tags: ['websocket'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          endpointId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          namespace: Type.String(),
          podName: Type.String(),
          containerName: Type.String(),
          command: Type.String(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
