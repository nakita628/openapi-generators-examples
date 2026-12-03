import { Elysia, t } from 'elysia'
import { DocSchema } from '../../components/schemas'
import { DocsModel } from './model'

export const docs = new Elysia()
  .model({ Doc: DocSchema })
  .post('/docs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DocsModel.createDocHeaders,
    body: 'Doc',
    response: { 201: t.Void(), 400: t.Void() },
    detail: {
      tags: ['Docs'],
      summary: 'Create doc',
      description: 'Create a new doc inside of this project',
      operationId: 'createDoc',
      security: [{ apiKey: [] }],
    },
  })
  .post('/docs/search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DocsModel.searchDocsQuery,
    headers: DocsModel.searchDocsHeaders,
    response: { 200: t.Void(), 500: t.Void() },
    detail: {
      tags: ['Docs'],
      summary: 'Search docs',
      description: 'Returns all docs that match the search',
      operationId: 'searchDocs',
      security: [{ apiKey: [] }],
    },
  })
  .get('/docs/:slug', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DocsModel.getDocParams,
    headers: DocsModel.getDocHeaders,
    response: { 200: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Docs'],
      summary: 'Get doc',
      description: 'Returns the doc with this slug',
      operationId: 'getDoc',
      security: [{ apiKey: [] }],
    },
  })
  .put('/docs/:slug', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DocsModel.updateDocParams,
    headers: DocsModel.updateDocHeaders,
    body: 'Doc',
    response: { 200: t.Void(), 400: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Docs'],
      summary: 'Update doc',
      description: 'Update a doc with this slug',
      operationId: 'updateDoc',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/docs/:slug', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DocsModel.deleteDocParams,
    headers: DocsModel.deleteDocHeaders,
    response: { 204: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Docs'],
      summary: 'Delete doc',
      description: 'Delete the doc with this slug',
      operationId: 'deleteDoc',
      security: [{ apiKey: [] }],
    },
  })
