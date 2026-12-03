import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { WatchEpisodesSchema, WatchPromosSchema } from '../components'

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

export const watchHandler = new Hono()
  .get(
    '/watch/episodes',
    describeRoute({
      tags: ['watch'],
      operationId: 'getWatchRecentEpisodes',
      responses: {
        '200': {
          description: 'Returns Recently Added Episodes',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WatchEpisodesSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/watch/episodes/popular',
    describeRoute({
      tags: ['watch'],
      operationId: 'getWatchPopularEpisodes',
      responses: {
        '200': {
          description: 'Returns Popular Episodes',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WatchEpisodesSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/watch/promos',
    describeRoute({
      tags: ['watch'],
      operationId: 'getWatchRecentPromos',
      responses: {
        '200': {
          description: 'Returns Recently Added Promotional Videos',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WatchPromosSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/watch/promos/popular',
    describeRoute({
      tags: ['watch'],
      operationId: 'getWatchPopularPromos',
      responses: {
        '200': {
          description: 'Returns Popular Promotional Videos',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(WatchPromosSchema)) },
          },
        },
        '400': { description: 'Error: Bad request. When required parameters were not supplied.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
