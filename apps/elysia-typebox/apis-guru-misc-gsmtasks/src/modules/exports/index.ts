import { Elysia, t } from 'elysia'
import {
  ExportSchema,
  ExportModelEnumSchema,
  FormatEnumSchema,
  PatchedExportSchema,
} from '../../components/schemas'
import { ExportsModel } from './model'

export const exports = new Elysia()
  .model({
    Export: ExportSchema,
    ExportModelEnum: ExportModelEnumSchema,
    FormatEnum: FormatEnumSchema,
    PatchedExport: PatchedExportSchema,
  })
  .get('/exports', ({ query }) => { throw new Error('Not implemented') }, {
    query: ExportsModel.exports_listQuery,
    response: { 200: t.Void() },
    detail: { tags: ['exports'], operationId: 'exports_list', security: [{ tokenAuth: [] }] },
  })
  .post('/exports', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: ExportsModel.exports_createQuery,
    body: 'Export',
    response: { 201: t.Void() },
    detail: { tags: ['exports'], operationId: 'exports_create', security: [{ tokenAuth: [] }] },
  })
  .get('/exports/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ExportsModel.exports_retrieveParams,
    query: ExportsModel.exports_retrieveQuery,
    response: { 200: t.Void() },
    detail: { tags: ['exports'], operationId: 'exports_retrieve', security: [{ tokenAuth: [] }] },
  })
  .put('/exports/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ExportsModel.exports_updateParams,
    query: ExportsModel.exports_updateQuery,
    body: 'Export',
    response: { 200: t.Void() },
    detail: { tags: ['exports'], operationId: 'exports_update', security: [{ tokenAuth: [] }] },
  })
  .delete('/exports/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ExportsModel.exports_destroyParams,
    query: ExportsModel.exports_destroyQuery,
    response: { 204: t.Void() },
    detail: { tags: ['exports'], operationId: 'exports_destroy', security: [{ tokenAuth: [] }] },
  })
  .patch('/exports/:id', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: ExportsModel.exports_partial_updateParams,
    query: ExportsModel.exports_partial_updateQuery,
    body: 'PatchedExport',
    response: { 200: t.Void() },
    detail: {
      tags: ['exports'],
      operationId: 'exports_partial_update',
      security: [{ tokenAuth: [] }],
    },
  })
