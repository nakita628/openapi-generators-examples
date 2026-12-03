import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { AssetsResponseSchema } from '../components'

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

export const assetsHandler = new Hono().get(
  '/assets',
  describeRoute({
    summary: 'query for underlying infrastructure assets',
    description: 'Returns the costs of Nodes, Disks, and Load Balancers.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(AssetsResponseSchema)) },
        },
      },
      '400': { description: 'Bad request — missing or invalid `window` parameter' },
      '500': { description: 'Internal server error — computing or filtering assets failed' },
    },
  }),
  validator('query', toStandardSchemaV1(Type.Object({ window: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
