import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NotFoundErrorResponse, UnauthorizedErrorResponse } from '../components'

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

export const serverHandler = new Hono()
  .get(
    '/server/info',
    describeRoute({
      summary: 'System Info',
      description: 'Perform a system status check and return the options.',
      operationId: 'serverInfo',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ data: Type.Optional(Type.Object({})) })),
              ),
            },
          },
          description: 'Successful request',
        },
        '401': UnauthorizedErrorResponse,
        '404': NotFoundErrorResponse,
      },
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/server/ping',
    describeRoute({
      summary: 'Ping',
      description: 'Ping, pong. Ping.. pong.',
      operationId: 'ping',
      responses: {
        '200': {
          content: {
            'application/text': {
              schema: resolver(
                toStandardSchemaV1(Type.String({ pattern: 'pong', examples: ['pong'] })),
              ),
            },
          },
          description: 'Successful request',
        },
      },
      tags: ['Server'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
