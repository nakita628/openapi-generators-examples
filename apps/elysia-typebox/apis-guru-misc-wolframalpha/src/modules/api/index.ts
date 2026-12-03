import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api/v1/cloud-plugin', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getWolframCloudResultsQuery,
    response: { 200: t.Void(), 400: t.Void(), 403: t.Void(), 500: t.Void(), 503: t.Void() },
    detail: {
      tags: [],
      summary: 'Evaluate Wolfram Language code',
      operationId: 'getWolframCloudResults',
    },
  })
  .get('/api/v1/llm-api', ({ query }) => { throw new Error('Not implemented') }, {
    query: ApiModel.getWolframAlphaResultsQuery,
    response: {
      200: t.Void(),
      400: t.Void(),
      403: t.Void(),
      500: t.Void(),
      501: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Get Wolfram|Alpha results',
      operationId: 'getWolframAlphaResults',
    },
  })
