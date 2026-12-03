import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ManagerLoginRequestSchema, ManagerLoginResponseSchema } from '../components'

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

export const managerHandler = new Hono().post(
  '/manager/login',
  describeRoute({
    summary: 'Manager Login',
    description: 'Login for manager access',
    tags: ['Manager'],
    responses: {
      '200': {
        description: 'Login successful',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ManagerLoginResponseSchema)) },
        },
      },
    },
  }),
  validator('json', toStandardSchemaV1(ManagerLoginRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
