import { Elysia, t } from 'elysia'
import { SystemModel } from './model'

export const system = new Elysia()
  .post('/system/console/bundles/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: SystemModel.postBundleParams,
    query: SystemModel.postBundleQuery,
    response: { default: t.Void() },
    detail: { tags: ['console'], operationId: 'postBundle' },
  })
  .get('/system/console/configMgr', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void(), '5XX': t.Void() },
    detail: { tags: ['console'], operationId: 'getConfigMgr' },
  })
  .post(
    '/system/console/configMgr/com.adobe.granite.auth.saml.SamlAuthenticationHandler',
    ({ query }) => { throw new Error('Not implemented') },
    {
      query: SystemModel.postSamlConfigurationQuery,
      response: { 200: t.Void(), 302: t.Void(), default: t.Void() },
      detail: { tags: ['console'], operationId: 'postSamlConfiguration' },
    },
  )
  .post('/system/console/jmx/com.adobe.granite:type=Repository/op/:action', ({ params }) => { throw new Error('Not implemented') }, {
    params: SystemModel.postJmxRepositoryParams,
    response: { default: t.Void() },
    detail: { tags: ['console'], operationId: 'postJmxRepository' },
  })
  .get('/system/console/status-productinfo.json', () => { throw new Error('Not implemented') }, {
    response: { default: SystemModel.getAemProductInfoResponsedefault },
    detail: { tags: ['console'], operationId: 'getAemProductInfo' },
  })
  .get('/system/health', ({ query }) => { throw new Error('Not implemented') }, {
    query: SystemModel.getAemHealthCheckQuery,
    response: { default: SystemModel.getAemHealthCheckResponsedefault },
    detail: { tags: ['custom'], operationId: 'getAemHealthCheck' },
  })
