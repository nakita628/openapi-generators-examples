import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CacheImageResponseSchema, ErrorSchema } from '../components'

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

export const imageHandler = new Hono().get(
  '/image/cache/car/:listingID/:imageID',
  describeRoute({
    description: 'Fetch the cached car image',
    operationId: 'getCachedImage',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(CacheImageResponseSchema)) },
        },
        description: 'Cached image of the car',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'Error',
      },
    },
    summary: 'Fetch cached image',
    tags: ['Car Cached Image'],
  }),
  validator(
    'param',
    toStandardSchemaV1(Type.Object({ listingID: Type.String(), imageID: Type.String() })),
  ),
  validator('query', toStandardSchemaV1(Type.Object({ api_key: Type.Optional(Type.String()) }))),
  (c) => { throw new Error('Not implemented') },
)
