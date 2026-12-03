import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { _401Response, _403Response, _422Response, DefaultResponse } from '../components'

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

export const webcronHandler = new Hono().get(
  '/webcron',
  describeRoute({
    tags: ['webcron'],
    summary: 'Executes the task scheduler via a webcron service',
    description: 'Executes the task scheduler via a webcron service',
    operationId: 'getWebcron',
    responses: {
      '200': {
        description: 'Success response',
        headers: {
          'X-MINIMUM-CLIENT-VERSION': { $ref: '#/components/headers/X-MINIMUM-CLIENT-VERSION' },
          'X-RateLimit-Remaining': { $ref: '#/components/headers/X-RateLimit-Remaining' },
          'X-RateLimit-Limit': { $ref: '#/components/headers/X-RateLimit-Limit' },
        },
      },
      '401': _401Response,
      '403': _403Response,
      '422': _422Response,
      default: DefaultResponse,
    },
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({ 'x-requested-with': Type.String({ examples: ['XMLHttpRequest'] }) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
