import { Elysia, t } from 'elysia'
import { DocsModel } from './model'

export const docs = new Elysia().get('/docs/schema', ({ query }) => { throw new Error('Not implemented') }, {
  query: DocsModel.docs_schema_retrieveQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['docs'],
    description:
      'OpenApi3 schema for this API. Format can be selected via content negotiation.\n\n- YAML: application/vnd.oai.openapi\n- JSON: application/vnd.oai.openapi+json',
    operationId: 'docs_schema_retrieve',
    security: [{ tokenAuth: [] }, {}],
  },
})
