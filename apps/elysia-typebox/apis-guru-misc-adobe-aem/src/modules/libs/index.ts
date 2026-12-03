import { Elysia, t } from 'elysia'
import { TruststoreInfoSchema, TruststoreItemsSchema } from '../../components/schemas'
import { LibsModel } from './model'

export const libs = new Elysia()
  .model({ TruststoreInfo: TruststoreInfoSchema, TruststoreItems: TruststoreItemsSchema })
  .get('/libs/granite/core/content/login.html', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: { tags: ['cq'], operationId: 'getLoginPage' },
  })
  .post('/libs/granite/security/post/authorizables', ({ query }) => { throw new Error('Not implemented') }, {
    query: LibsModel.postAuthorizablesQuery,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'postAuthorizables' },
  })
  .post('/libs/granite/security/post/sslSetup.html', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LibsModel.sslSetupQuery,
    body: LibsModel.sslSetupBody,
    response: { default: t.Void() },
    detail: { tags: ['granite'], operationId: 'sslSetup' },
  })
  .post('/libs/granite/security/post/truststore', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: LibsModel.postTruststoreQuery,
    body: LibsModel.postTruststoreBody,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'postTruststore' },
  })
  .get('/libs/granite/security/truststore.json', () => { throw new Error('Not implemented') }, {
    response: { 200: 'TruststoreInfo', default: LibsModel.getTruststoreInfoResponsedefault },
    detail: { tags: ['sling'], operationId: 'getTruststoreInfo' },
  })
  .post('/libs/replication/treeactivation.html', ({ query }) => { throw new Error('Not implemented') }, {
    query: LibsModel.postTreeActivationQuery,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'postTreeActivation' },
  })
