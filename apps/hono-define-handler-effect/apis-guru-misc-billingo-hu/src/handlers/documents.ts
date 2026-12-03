import { Hono } from 'hono'
import {
  getDocumentsHandler,
  postDocumentsHandler,
  getDocumentsIdHandler,
  postDocumentsIdCancelHandler,
  postDocumentsIdCreateFromProformaHandler,
  getDocumentsIdDownloadHandler,
  getDocumentsIdOnlineSzamlaHandler,
  getDocumentsIdPaymentsHandler,
  putDocumentsIdPaymentsHandler,
  deleteDocumentsIdPaymentsHandler,
  getDocumentsIdPublicUrlHandler,
  postDocumentsIdSendHandler,
} from '../routes'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    getDocumentsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents',
    postDocumentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:id',
    getDocumentsIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/:id/cancel',
    postDocumentsIdCancelHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/:id/create-from-proforma',
    postDocumentsIdCreateFromProformaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:id/download',
    getDocumentsIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:id/online-szamla',
    getDocumentsIdOnlineSzamlaHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:id/payments',
    getDocumentsIdPaymentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/documents/:id/payments',
    putDocumentsIdPaymentsHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/documents/:id/payments',
    deleteDocumentsIdPaymentsHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/:id/public-url',
    getDocumentsIdPublicUrlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/:id/send',
    postDocumentsIdSendHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
