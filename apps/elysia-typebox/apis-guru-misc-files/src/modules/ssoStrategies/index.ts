import { Elysia, t } from 'elysia'
import { SsoStrategyEntitySchema } from '../../components/schemas'
import { SsoStrategiesModel } from './model'

export const ssoStrategies = new Elysia()
  .model({ SsoStrategyEntity: SsoStrategyEntitySchema })
  .get('/sso_strategies', ({ query }) => { throw new Error('Not implemented') }, {
    query: SsoStrategiesModel.GetSsoStrategiesQuery,
    response: {
      200: SsoStrategiesModel.GetSsoStrategiesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sso_strategies'],
      summary: 'List Sso Strategies',
      description: 'List Sso Strategies',
      operationId: 'GetSsoStrategies',
    },
  })
  .get('/sso_strategies/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: SsoStrategiesModel.GetSsoStrategiesIdParams,
    response: {
      200: 'SsoStrategyEntity',
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sso_strategies'],
      summary: 'Show Sso Strategy',
      description: 'Show Sso Strategy',
      operationId: 'GetSsoStrategiesId',
    },
  })
  .post('/sso_strategies/:id/sync', ({ params }) => { throw new Error('Not implemented') }, {
    params: SsoStrategiesModel.PostSsoStrategiesIdSyncParams,
    response: {
      204: t.Void(),
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['sso_strategies'],
      summary: 'Synchronize provisioning data with the SSO remote server.',
      description: 'Synchronize provisioning data with the SSO remote server.',
      operationId: 'PostSsoStrategiesIdSync',
    },
  })
