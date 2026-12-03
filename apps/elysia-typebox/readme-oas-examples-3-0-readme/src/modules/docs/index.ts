import { Elysia, t } from 'elysia'
import {
  BaseErrorSchema,
  DocSchemaPostSchema,
  DocSchemaPutSchema,
  DocSchemaResponseSchema,
  ErrorAPIKEYEMPTYSchema,
  ErrorAPIKEYMISMATCHSchema,
  ErrorAPIKEYNOTFOUNDSchema,
  ErrorDOCINVALIDSchema,
  ErrorDOCNOTFOUNDSchema,
} from '../../components/schemas'
import { DocsModel } from './model'

export const docs = new Elysia()
  .model({
    BaseError: BaseErrorSchema,
    DocSchemaPost: DocSchemaPostSchema,
    DocSchemaPut: DocSchemaPutSchema,
    DocSchemaResponse: DocSchemaResponseSchema,
    ErrorAPIKEYEMPTY: ErrorAPIKEYEMPTYSchema,
    ErrorAPIKEYMISMATCH: ErrorAPIKEYMISMATCHSchema,
    ErrorAPIKEYNOTFOUND: ErrorAPIKEYNOTFOUNDSchema,
    ErrorDOCINVALID: ErrorDOCINVALIDSchema,
    ErrorDOCNOTFOUND: ErrorDOCNOTFOUNDSchema,
  })
  .get('/docs/:slug', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DocsModel.getDocParams,
    headers: DocsModel.getDocHeaders,
    response: {
      200: 'DocSchemaResponse',
      401: DocsModel.getDocResponse401,
      403: DocsModel.getDocResponse403,
      404: 'ErrorDOCNOTFOUND',
    },
    detail: {
      tags: ['Docs'],
      summary: 'Get doc',
      description: 'Returns the doc with this slug.',
      operationId: 'getDoc',
      security: [{ apiKey: [] }],
    },
  })
  .put('/docs/:slug', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: DocsModel.updateDocParams,
    headers: DocsModel.updateDocHeaders,
    body: 'DocSchemaPut',
    response: {
      200: 'DocSchemaResponse',
      400: 'ErrorDOCINVALID',
      401: DocsModel.updateDocResponse401,
      403: DocsModel.updateDocResponse403,
      404: 'ErrorDOCNOTFOUND',
    },
    detail: {
      tags: ['Docs'],
      summary: 'Update doc',
      description: 'Update a doc with this slug.',
      operationId: 'updateDoc',
      security: [{ apiKey: [] }],
    },
  })
  .delete('/docs/:slug', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DocsModel.deleteDocParams,
    headers: DocsModel.deleteDocHeaders,
    response: {
      204: t.Void(),
      401: DocsModel.deleteDocResponse401,
      403: DocsModel.deleteDocResponse403,
      404: 'ErrorDOCNOTFOUND',
    },
    detail: {
      tags: ['Docs'],
      summary: 'Delete doc',
      description: 'Delete the doc with this slug.',
      operationId: 'deleteDoc',
      security: [{ apiKey: [] }],
    },
  })
  .get('/docs/:slug/production', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DocsModel.getProductionDocParams,
    headers: DocsModel.getProductionDocHeaders,
    response: {
      200: 'DocSchemaResponse',
      401: DocsModel.getProductionDocResponse401,
      403: DocsModel.getProductionDocResponse403,
      404: 'ErrorDOCNOTFOUND',
    },
    detail: {
      tags: ['Docs'],
      summary: 'Get production doc',
      description:
        'This is intended for use by enterprise users with staging enabled. This endpoint will return the live version of your document, whereas the standard endpoint will always return staging.',
      operationId: 'getProductionDoc',
      security: [{ apiKey: [] }],
    },
  })
  .post('/docs', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: DocsModel.createDocHeaders,
    body: 'DocSchemaPost',
    response: {
      201: 'DocSchemaResponse',
      400: 'ErrorDOCINVALID',
      401: DocsModel.createDocResponse401,
      403: DocsModel.createDocResponse403,
    },
    detail: {
      tags: ['Docs'],
      summary: 'Create doc',
      description: 'Create a new doc inside of this project.',
      operationId: 'createDoc',
      security: [{ apiKey: [] }],
    },
  })
  .post('/docs/search', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DocsModel.searchDocsQuery,
    headers: DocsModel.searchDocsHeaders,
    response: {
      200: t.Void(),
      401: DocsModel.searchDocsResponse401,
      403: DocsModel.searchDocsResponse403,
    },
    detail: {
      tags: ['Docs'],
      summary: 'Search docs',
      description: 'Returns all docs that match the search.',
      operationId: 'searchDocs',
      security: [{ apiKey: [] }],
    },
  })
