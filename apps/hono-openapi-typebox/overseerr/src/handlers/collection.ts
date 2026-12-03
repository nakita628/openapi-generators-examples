import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CollectionSchema } from '../components'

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

export const collectionHandler = new Hono().get(
  '/collection/:collectionId',
  describeRoute({
    summary: 'Get collection details',
    description: 'Returns full collection details in a JSON object.',
    tags: ['collection'],
    responses: {
      '200': {
        description: 'Collection details',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(CollectionSchema)) } },
      },
    },
  }),
  validator(
    'param',
    toStandardSchemaV1(
      Type.Object({
        collectionId: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
            (value) => Number.isFinite(Number(value)),
            () => 'must be a finite number',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
  ),
  validator(
    'query',
    toStandardSchemaV1(Type.Object({ language: Type.Optional(Type.String({ examples: ['en'] })) })),
  ),
  (c) => { throw new Error('Not implemented') },
)
