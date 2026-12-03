import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { APIResponseSongSchema } from '../components'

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

export const songHandler = new Hono().get(
  '/song/search',
  describeRoute({
    description:
      'Endpoint for an end-user client to search songs from the database given a String query.\n\nIf you want to run the /song/search operation, you can do so via an HTTP GET command to the following URL:\n\n```\nhttps://searchly.asuarez.dev/api/v1/song/search\n```\n',
    operationId: 'src.searchly.api.v1.controllers.song.search',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(APIResponseSongSchema)) },
        },
        description:
          'Standard SearchLy API v1 JSON response. You should check the `error` attribute to determine if there was an error.',
      },
      default: {
        content: {
          'application/text': {
            schema: resolver(
              toStandardSchemaV1(Type.String({ description: 'Error description.' })),
            ),
          },
        },
        description: 'Unexpected error.',
      },
    },
    summary: 'API endpoint to search songs from the database given a query',
    tags: ['song'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ query: Type.String() }))),
  (c) => { throw new Error('Not implemented') },
)
