import { Elysia, t } from 'elysia'
import { APIResponseSimilaritySchema } from '../../components/schemas'
import { SimilarityModel } from './model'

export const similarity = new Elysia()
  .model({ APIResponseSimilarity: APIResponseSimilaritySchema })
  .post('/similarity/by_content', ({ body }) => { throw new Error('Not implemented') }, {
    body: SimilarityModel.srcSearchlyApiV1ControllersSimilarityByContentBody,
    response: { 200: 'APIResponseSimilarity', default: t.Void() },
    detail: {
      tags: ['similarity'],
      summary: 'API endpoint to search similarity using content',
      description:
        'Endpoint for an end-user client to search similarity by content.\n\nIf you want to run the /similarity/by_content operation, you can do so via an HTTP POST command to the following URL:\n\n```\nhttps://searchly.asuarez.dev/api/v1/similarity/by_content\n```\n',
      operationId: 'src.searchly.api.v1.controllers.similarity.by_content',
    },
  })
  .get('/similarity/by_song', ({ query }) => { throw new Error('Not implemented') }, {
    query: SimilarityModel.srcSearchlyApiV1ControllersSimilarityBySongQuery,
    response: { 200: 'APIResponseSimilarity', default: t.Void() },
    detail: {
      tags: ['similarity'],
      summary: 'API endpoint to search similarity using a song identifier',
      description:
        'Endpoint for an end-user client to search similarity by song identifier.\n\nIf you want to run the /similarity/by_song operation, you can do so via an HTTP GET command to the following URL:\n\n```\nhttps://searchly.asuarez.dev/api/v1/similarity/by_song\n```\n',
      operationId: 'src.searchly.api.v1.controllers.similarity.by_song',
    },
  })
