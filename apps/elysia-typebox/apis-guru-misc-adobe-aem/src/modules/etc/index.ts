import { Elysia, t } from 'elysia'
import { EtcModel } from './model'

export const etc = new Elysia()
  .get('/etc/replication/agents.:runmode/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: EtcModel.getAgentParams,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'getAgent' },
  })
  .post('/etc/replication/agents.:runmode/:name', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: EtcModel.postAgentParams,
    query: EtcModel.postAgentQuery,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'postAgent' },
  })
  .delete('/etc/replication/agents.:runmode/:name', ({ params }) => { throw new Error('Not implemented') }, {
    params: EtcModel.deleteAgentParams,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'deleteAgent' },
  })
  .post('/etc/truststore', ({ body }) => { throw new Error('Not implemented') }, {
    body: EtcModel.postTruststorePKCS12Body,
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'postTruststorePKCS12' },
  })
  .get('/etc/truststore/truststore.p12', () => { throw new Error('Not implemented') }, {
    response: { default: t.Void() },
    detail: { tags: ['sling'], operationId: 'getTruststore' },
  })
