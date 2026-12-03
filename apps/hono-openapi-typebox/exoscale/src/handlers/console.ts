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

export const consoleHandler = new Hono().get(
  '/console/:id',
  describeRoute({
    tags: ['instance'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': {
            schema: resolver(
              toStandardSchemaV1(
                Type.Object({
                  url: Type.Optional(Type.String()),
                  host: Type.Optional(Type.String()),
                  path: Type.Optional(Type.String()),
                }),
              ),
            ),
          },
        },
      },
    },
    description: '',
    summary:
      'Retrieve signed url valid for 60 seconds to connect via console-proxy websocket to VM VNC console.',
    operationId: 'get-console-proxy-url',
  }),
  validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
  (c) => { throw new Error('Not implemented') },
)
