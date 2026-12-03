import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { WatchProviderDetailsSchema, WatchProviderRegionSchema } from '../components'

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

export const watchprovidersHandler = new Hono()
  .get(
    '/watchproviders/regions',
    describeRoute({
      summary: 'Get watch provider regions',
      description: 'Returns a list of all available watch provider regions.\n',
      tags: ['other'],
      responses: {
        '200': {
          description: 'Watch provider regions returned',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WatchProviderRegionSchema))),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/watchproviders/movies',
    describeRoute({
      summary: 'Get watch provider movies',
      description: 'Returns a list of all available watch providers for movies.\n',
      tags: ['other'],
      responses: {
        '200': {
          description: 'Watch providers for movies returned',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WatchProviderDetailsSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ watchRegion: Type.String({ examples: ['US'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/watchproviders/tv',
    describeRoute({
      summary: 'Get watch provider series',
      description: 'Returns a list of all available watch providers for series.\n',
      tags: ['other'],
      responses: {
        '200': {
          description: 'Watch providers for series returned',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(WatchProviderDetailsSchema))),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ watchRegion: Type.String({ examples: ['US'] }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
