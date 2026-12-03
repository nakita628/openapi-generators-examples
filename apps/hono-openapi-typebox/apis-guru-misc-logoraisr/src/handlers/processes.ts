import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import type { StaticDecode, StaticEncode, TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ProcessSchema } from '../components'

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

export const processesHandler = new Hono().get(
  '/processes/',
  describeRoute({
    description: 'This GET-Method lists all on logoraisr available processes.',
    operationId: 'processes_list',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ProcessSchema)) } },
        description: '',
      },
    },
    summary: 'Get process list.',
    tags: ['processes'],
  }),
  (c) => { throw new Error('Not implemented') },
)
