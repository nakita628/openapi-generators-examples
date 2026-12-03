import { Hono } from 'hono'
import {
  getFormatsHandler,
  postFormatsHandler,
  getFormatsDocumentTypesHandler,
  getFormatsFormatIdHandler,
  deleteFormatsFormatIdHandler,
  patchFormatsFormatIdHandler,
  getFormatsScopeTagFieldsHandler,
} from '../routes'

export const formatsHandler = new Hono()
  .get(
    '/formats',
    getFormatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/formats',
    postFormatsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/formats/document_types',
    getFormatsDocumentTypesHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/formats/:format_id',
    getFormatsFormatIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/formats/:format_id',
    deleteFormatsFormatIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/formats/:format_id',
    patchFormatsFormatIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/formats/:scope/tag_fields',
    getFormatsScopeTagFieldsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
