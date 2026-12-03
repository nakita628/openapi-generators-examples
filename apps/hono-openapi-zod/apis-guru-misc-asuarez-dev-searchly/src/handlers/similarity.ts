import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { APIResponseSimilaritySchema } from '../components'

export const similarityHandler = new Hono()
  .post(
    '/similarity/by_content',
    describeRoute({
      description:
        'Endpoint for an end-user client to search similarity by content.\n\nIf you want to run the /similarity/by_content operation, you can do so via an HTTP POST command to the following URL:\n\n```\nhttps://searchly.asuarez.dev/api/v1/similarity/by_content\n```\n',
      operationId: 'src.searchly.api.v1.controllers.similarity.by_content',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(APIResponseSimilaritySchema) } },
          description:
            'Standard SearchLy API v1 JSON response. You should check the `error` attribute to determine if there was an error.',
        },
        default: {
          content: {
            'application/text': {
              schema: resolver(z.string().meta({ description: 'Error description.' })),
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
      z.object({
        content: z
          .string()
          .meta({ description: 'Content for searching similarity.' })
          .exactOptional(),
      }),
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
          content: { 'application/json': { schema: resolver(APIResponseSimilaritySchema) } },
          description:
            'Standard SearchLy API v1 JSON response. You should check the `error` attribute to determine if there was an error.',
        },
        default: {
          content: {
            'application/text': {
              schema: resolver(z.string().meta({ description: 'Error description.' })),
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
      z.object({
        song_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
