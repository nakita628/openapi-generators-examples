import { Hono } from 'hono'
import {
  getDocumentsTemplatesHandler,
  postDocumentsTemplatesHandler,
  getDocumentsTemplatesTemplateIDHandler,
  putDocumentsTemplatesTemplateIDHandler,
  deleteDocumentsTemplatesTemplateIDHandler,
  getDocumentsTemplatesTemplateIDLabelsHandler,
  postDocumentsTemplatesTemplateIDLabelsHandler,
  deleteDocumentsTemplatesTemplateIDLabelsLabelIDHandler,
} from '../routes'

export const documentsHandler = new Hono()
  .get(
    '/documents/templates',
    getDocumentsTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/templates',
    postDocumentsTemplatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/templates/:templateID',
    getDocumentsTemplatesTemplateIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/documents/templates/:templateID',
    putDocumentsTemplatesTemplateIDHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/documents/templates/:templateID',
    deleteDocumentsTemplatesTemplateIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/documents/templates/:templateID/labels',
    getDocumentsTemplatesTemplateIDLabelsHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/documents/templates/:templateID/labels',
    postDocumentsTemplatesTemplateIDLabelsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/documents/templates/:templateID/labels/:labelID',
    deleteDocumentsTemplatesTemplateIDLabelsLabelIDHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
