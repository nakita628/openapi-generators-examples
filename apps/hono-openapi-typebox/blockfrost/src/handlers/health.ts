import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { _400Response, _403Response, _418Response, _429Response, _500Response } from '../components'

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

export const healthHandler = new Hono()
  .get(
    '/health',
    describeRoute({
      tags: ['Health'],
      summary: 'Backend health status',
      security: [],
      description:
        'Return backend status as a boolean. Your application should handle situations when backend for the given chain is unavailable.\n',
      responses: {
        '200': {
          description: 'Return the boolean indicating the health of the backend.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ is_healthy: Type.Boolean({ examples: [true] }) })),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/health/clock',
    describeRoute({
      tags: ['Health'],
      summary: 'Current backend time',
      description:
        'This endpoint provides the current UNIX time. Your application might\nuse this to verify if the client clock is not out of sync.\n',
      responses: {
        '200': {
          description: 'Return the current UNIX time in milliseconds.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ server_time: Type.Integer({ examples: [1603400958947] }) }),
                ),
              ),
            },
          },
        },
        '400': _400Response,
        '403': _403Response,
        '418': _418Response,
        '429': _429Response,
        '500': _500Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
