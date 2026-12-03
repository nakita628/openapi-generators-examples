import { Hono } from 'hono'
import {
  getExtrasCustomFieldChoicesIndexHandler,
  getExtrasCustomFieldChoicesIdIndexHandler,
  getExtrasConfigContextsIndexHandler,
  postExtrasConfigContextsIndexHandler,
  getExtrasConfigContextsIdIndexHandler,
  putExtrasConfigContextsIdIndexHandler,
  deleteExtrasConfigContextsIdIndexHandler,
  patchExtrasConfigContextsIdIndexHandler,
  getExtrasExportTemplatesIndexHandler,
  postExtrasExportTemplatesIndexHandler,
  getExtrasExportTemplatesIdIndexHandler,
  putExtrasExportTemplatesIdIndexHandler,
  deleteExtrasExportTemplatesIdIndexHandler,
  patchExtrasExportTemplatesIdIndexHandler,
  getExtrasGraphsIndexHandler,
  postExtrasGraphsIndexHandler,
  getExtrasGraphsIdIndexHandler,
  putExtrasGraphsIdIndexHandler,
  deleteExtrasGraphsIdIndexHandler,
  patchExtrasGraphsIdIndexHandler,
  getExtrasImageAttachmentsIndexHandler,
  postExtrasImageAttachmentsIndexHandler,
  getExtrasImageAttachmentsIdIndexHandler,
  putExtrasImageAttachmentsIdIndexHandler,
  deleteExtrasImageAttachmentsIdIndexHandler,
  patchExtrasImageAttachmentsIdIndexHandler,
  getExtrasObjectChangesIndexHandler,
  getExtrasObjectChangesIdIndexHandler,
  getExtrasReportsIndexHandler,
  getExtrasReportsIdIndexHandler,
  postExtrasReportsIdRunIndexHandler,
  getExtrasScriptsIndexHandler,
  getExtrasScriptsIdIndexHandler,
  getExtrasTagsIndexHandler,
  postExtrasTagsIndexHandler,
  getExtrasTagsIdIndexHandler,
  putExtrasTagsIdIndexHandler,
  deleteExtrasTagsIdIndexHandler,
  patchExtrasTagsIdIndexHandler,
} from '../routes'

export const extrasHandler = new Hono()
  .get(
    '/extras/_custom_field_choices/',
    getExtrasCustomFieldChoicesIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/_custom_field_choices/:id/',
    getExtrasCustomFieldChoicesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/config-contexts/',
    getExtrasConfigContextsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/config-contexts/',
    postExtrasConfigContextsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/config-contexts/:id/',
    getExtrasConfigContextsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/config-contexts/:id/',
    putExtrasConfigContextsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/config-contexts/:id/',
    deleteExtrasConfigContextsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/config-contexts/:id/',
    patchExtrasConfigContextsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/export-templates/',
    getExtrasExportTemplatesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/export-templates/',
    postExtrasExportTemplatesIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/export-templates/:id/',
    getExtrasExportTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/export-templates/:id/',
    putExtrasExportTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/export-templates/:id/',
    deleteExtrasExportTemplatesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/export-templates/:id/',
    patchExtrasExportTemplatesIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/graphs/',
    getExtrasGraphsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/graphs/',
    postExtrasGraphsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/graphs/:id/',
    getExtrasGraphsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/graphs/:id/',
    putExtrasGraphsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/graphs/:id/',
    deleteExtrasGraphsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/graphs/:id/',
    patchExtrasGraphsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/image-attachments/',
    getExtrasImageAttachmentsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/image-attachments/',
    postExtrasImageAttachmentsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/image-attachments/:id/',
    getExtrasImageAttachmentsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/image-attachments/:id/',
    putExtrasImageAttachmentsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/image-attachments/:id/',
    deleteExtrasImageAttachmentsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/image-attachments/:id/',
    patchExtrasImageAttachmentsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/object-changes/',
    getExtrasObjectChangesIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/object-changes/:id/',
    getExtrasObjectChangesIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/reports/',
    getExtrasReportsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/reports/:id/',
    getExtrasReportsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/reports/:id/run/',
    postExtrasReportsIdRunIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/scripts/',
    getExtrasScriptsIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/scripts/:id/',
    getExtrasScriptsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/tags/',
    getExtrasTagsIndexHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/extras/tags/',
    postExtrasTagsIndexHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/extras/tags/:id/',
    getExtrasTagsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/extras/tags/:id/',
    putExtrasTagsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/extras/tags/:id/',
    deleteExtrasTagsIdIndexHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/extras/tags/:id/',
    patchExtrasTagsIdIndexHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
