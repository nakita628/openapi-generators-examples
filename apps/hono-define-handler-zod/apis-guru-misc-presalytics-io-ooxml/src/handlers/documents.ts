import { Hono } from 'hono'
import {
  postDocumentsHandler,
  getDocumentsChildObjectsIdHandler,
  postDocumentsCloneIdHandler,
  getDocumentsDocumentTypeHandler,
  getDocumentsDocumentTypeTypeIdTypeIdHandler,
  getDocumentsDocumentTypeIdHandler,
  getDocumentsDownloadIdHandler,
  getDocumentsIdHandler,
  deleteDocumentsIdHandler,
} from '../routes'

export const documentsHandler = new Hono()
  .post(
    '/Documents',
    postDocumentsHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Documents/ChildObjects/:id',
    getDocumentsChildObjectsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/Documents/Clone/:id',
    postDocumentsCloneIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Documents/DocumentType',
    getDocumentsDocumentTypeHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Documents/DocumentType/TypeId/:type_id',
    getDocumentsDocumentTypeTypeIdTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Documents/DocumentType/:id',
    getDocumentsDocumentTypeIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Documents/Download/:id',
    getDocumentsDownloadIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/Documents/:id',
    getDocumentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/Documents/:id',
    deleteDocumentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
