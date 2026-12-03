import { Hono } from 'hono'
import {
  getCreditNotesHandler,
  postCreditNotesHandler,
  getCreditNotesLagoIdHandler,
  putCreditNotesLagoIdHandler,
  postCreditNotesLagoIdDownloadHandler,
  postCreditNotesLagoIdDownloadXmlHandler,
  postCreditNotesEstimateHandler,
  putCreditNotesLagoIdVoidHandler,
  postCreditNotesLagoIdMetadataHandler,
  deleteCreditNotesLagoIdMetadataHandler,
  patchCreditNotesLagoIdMetadataHandler,
  deleteCreditNotesLagoIdMetadataKeyHandler,
} from '../routes'

export const creditNotesHandler = new Hono()
  .get(
    '/credit_notes',
    getCreditNotesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes',
    postCreditNotesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/credit_notes/:lago_id',
    getCreditNotesLagoIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/credit_notes/:lago_id',
    putCreditNotesLagoIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes/:lago_id/download',
    postCreditNotesLagoIdDownloadHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes/:lago_id/download_xml',
    postCreditNotesLagoIdDownloadXmlHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes/estimate',
    postCreditNotesEstimateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/credit_notes/:lago_id/void',
    putCreditNotesLagoIdVoidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/credit_notes/:lago_id/metadata',
    postCreditNotesLagoIdMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/credit_notes/:lago_id/metadata',
    deleteCreditNotesLagoIdMetadataHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/credit_notes/:lago_id/metadata',
    patchCreditNotesLagoIdMetadataHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/credit_notes/:lago_id/metadata/:key',
    deleteCreditNotesLagoIdMetadataKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
