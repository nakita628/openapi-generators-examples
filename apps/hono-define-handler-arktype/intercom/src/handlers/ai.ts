import { Hono } from 'hono'
import {
  getAiContentImportSourcesHandler,
  postAiContentImportSourcesHandler,
  getAiContentImportSourcesSourceIdHandler,
  putAiContentImportSourcesSourceIdHandler,
  deleteAiContentImportSourcesSourceIdHandler,
  getAiExternalPagesHandler,
  postAiExternalPagesHandler,
  getAiExternalPagesPageIdHandler,
  putAiExternalPagesPageIdHandler,
  deleteAiExternalPagesPageIdHandler,
  postAiExternalPagesExternalPageIdTagsHandler,
  deleteAiExternalPagesExternalPageIdTagsIdHandler,
} from '../routes'

export const aiHandler = new Hono()
  .get(
    '/ai/content_import_sources',
    getAiContentImportSourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ai/content_import_sources',
    postAiContentImportSourcesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai/content_import_sources/:source_id',
    getAiContentImportSourcesSourceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ai/content_import_sources/:source_id',
    putAiContentImportSourcesSourceIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ai/content_import_sources/:source_id',
    deleteAiContentImportSourcesSourceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai/external_pages',
    getAiExternalPagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ai/external_pages',
    postAiExternalPagesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/ai/external_pages/:page_id',
    getAiExternalPagesPageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/ai/external_pages/:page_id',
    putAiExternalPagesPageIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ai/external_pages/:page_id',
    deleteAiExternalPagesPageIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ai/external_pages/:external_page_id/tags',
    postAiExternalPagesExternalPageIdTagsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/ai/external_pages/:external_page_id/tags/:id',
    deleteAiExternalPagesExternalPageIdTagsIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
