import { Elysia, t } from 'elysia'
import { ApiModel } from './model'

export const api = new Elysia()
  .get('/api', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the swagger specification for the API.',
      operationId: 'getApi',
    },
  })
  .get('/api/projects:.format', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ApiModel.getApiProjectsByFormatParams,
    query: ApiModel.getApiProjectsByFormatQuery,
    response: { 200: ApiModel.getApiProjectsByFormatResponse200, default: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of available technology project IDs.',
      operationId: 'getApiProjectsBy-.format',
    },
  })
