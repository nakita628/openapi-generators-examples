import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { APIResponseSimilaritySchema } from '../components'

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

export const similarityHandler = new Hono()
  .post(
    '/similarity/by_content',
    describeRoute({
      description:
        'Endpoint for an end-user client to search similarity by content.\n\nIf you want to run the /similarity/by_content operation, you can do so via an HTTP POST command to the following URL:\n\n```\nhttps://searchly.asuarez.dev/api/v1/similarity/by_content\n```\n',
      operationId: 'src.searchly.api.v1.controllers.similarity.by_content',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(APIResponseSimilaritySchema)),
            },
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
      summary: 'API endpoint to search similarity using content',
      tags: ['similarity'],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          content: Type.Optional(Type.String({ description: 'Content for searching similarity.' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/similarity/by_song',
    describeRoute({
      description:
        'Endpoint for an end-user client to search similarity by song identifier.\n\nIf you want to run the /similarity/by_song operation, you can do so via an HTTP GET command to the following URL:\n\n```\nhttps://searchly.asuarez.dev/api/v1/similarity/by_song\n```\n',
      operationId: 'src.searchly.api.v1.controllers.similarity.by_song',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(APIResponseSimilaritySchema)),
            },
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
      summary: 'API endpoint to search similarity using a song identifier',
      tags: ['similarity'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          song_id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
