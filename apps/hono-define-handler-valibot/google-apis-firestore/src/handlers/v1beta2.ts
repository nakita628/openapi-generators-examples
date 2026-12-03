import { Hono } from 'hono'
import {
  getV1beta2NameHandler,
  deleteV1beta2NameHandler,
  patchV1beta2NameHandler,
  postV1beta2NameExportDocumentsHandler,
  postV1beta2NameImportDocumentsHandler,
  getV1beta2ParentFieldsHandler,
  getV1beta2ParentIndexesHandler,
  postV1beta2ParentIndexesHandler,
} from '../routes'

export const v1beta2Handler = new Hono()
  .get(
    '/v1beta2/:name',
    getV1beta2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta2/:name',
    deleteV1beta2NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1beta2/:name',
    patchV1beta2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:name:exportDocuments',
    postV1beta2NameExportDocumentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:name:importDocuments',
    postV1beta2NameImportDocumentsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:parent/fields',
    getV1beta2ParentFieldsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:parent/indexes',
    getV1beta2ParentIndexesHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:parent/indexes',
    postV1beta2ParentIndexesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
