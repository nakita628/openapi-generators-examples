import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { APIResponseSongSchema } from '../components'

export const songHandler = new Hono().get(
  '/song/search',
  describeRoute({
    description:
      'Endpoint for an end-user client to search songs from the database given a String query.\n\nIf you want to run the /song/search operation, you can do so via an HTTP GET command to the following URL:\n\n```\nhttps://searchly.asuarez.dev/api/v1/song/search\n```\n',
    operationId: 'src.searchly.api.v1.controllers.song.search',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(APIResponseSongSchema) } },
        description:
          'Standard SearchLy API v1 JSON response. You should check the `error` attribute to determine if there was an error.',
      },
      default: {
        content: {
          'application/text': {
            schema: resolver(v.pipe(v.string(), v.description('Error description.'))),
          },
        },
        description: 'Unexpected error.',
      },
    },
    summary: 'API endpoint to search songs from the database given a query',
    tags: ['song'],
  }),
  validator('query', v.object({ query: v.string() })),
  (c) => { throw new Error('Not implemented') },
)
