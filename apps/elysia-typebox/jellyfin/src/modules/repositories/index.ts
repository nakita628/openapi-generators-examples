import { Elysia, t } from 'elysia'
import { RepositoryInfoSchema } from '../../components/schemas'
import { RepositoriesModel } from './model'

export const repositories = new Elysia()
  .model({ RepositoryInfo: RepositoryInfoSchema })
  .get('/Repositories', () => { throw new Error('Not implemented') }, {
    response: {
      200: RepositoriesModel.GetRepositoriesResponse200,
      401: t.Void(),
      403: t.Void(),
      503: t.Void(),
    },
    detail: {
      tags: ['Plugin'],
      summary: 'Gets all package repositories.',
      operationId: 'GetRepositories',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
  .post('/Repositories', ({ body }) => { throw new Error('Not implemented') }, {
    body: RepositoriesModel.SetRepositoriesBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['Plugin'],
      summary: 'Sets the enabled and existing package repositories.',
      operationId: 'SetRepositories',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
