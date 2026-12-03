import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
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

export const pairHandler = new Hono().get(
  '/pair/sim/jaccard/:id1/:id2',
  describeRoute({
    operationId: 'get_pair_sim_jaccard_resource',
    responses: { '200': { description: 'Success' } },
    summary: 'Get pairwise similarity',
    tags: ['pair/sim'],
  }),
  validator('param', toStandardSchemaV1(Type.Object({ id2: Type.String(), id1: Type.String() }))),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ object_category: Type.Optional(Type.String()) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
