import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SuccessStatusSchema } from '../components'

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

export const configHandler = new Hono().post(
  '/config',
  describeRoute({
    tags: ['operations'],
    summary: 'Toggle Slow Request Log',
    description:
      'Enable logging of requests that take over a defined threshold of time. Default is `-1` which disables slow request logging. Slow requests are logged to the primary log file, with the prefix SLOW REQUEST.',
    operationId: 'toggleSlowRequestLog',
    responses: {
      '200': {
        description: 'Toggle Slow Request Log database succeeded.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(SuccessStatusSchema)) },
        },
      },
    },
  }),
  validator(
    'json',
    toStandardSchemaV1(
      Type.Object(
        { 'log-slow-requests-time-ms': Type.Integer() },
        { examples: ['{"log-slow-requests-time-ms": 2000}\n'] },
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
