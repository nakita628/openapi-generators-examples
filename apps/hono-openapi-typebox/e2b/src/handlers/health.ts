import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { _401Response, _429Response } from '../components'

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

export const healthHandler = new Hono().get(
  '/health',
  describeRoute({
    summary: 'Health check',
    description: 'Health check',
    responses: {
      '200': {
        description: 'The service is healthy',
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
      },
      '401': _401Response,
      '429': _429Response,
      '503': {
        description: 'The service is starting up or draining',
        content: { 'text/plain': { schema: resolver(toStandardSchemaV1(Type.String())) } },
      },
    },
  }),
  (c) => { throw new Error('Not implemented') },
)
