import { Hono } from 'hono'
import {
  getTemplatesHandler,
  postTemplatesHandler,
  postTemplatesOutputHandler,
  getTemplatesTemplateIdHandler,
  putTemplatesTemplateIdHandler,
  deleteTemplatesTemplateIdHandler,
  postTemplatesTemplateIdCopyHandler,
  postTemplatesTemplateIdEditorHandler,
  postTemplatesTemplateIdOutputHandler,
} from '../routes'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    getTemplatesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates',
    postTemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/output',
    postTemplatesOutputHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/templateId',
    getTemplatesTemplateIdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/templates/templateId',
    putTemplatesTemplateIdHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/templates/templateId',
    deleteTemplatesTemplateIdHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/templateId/copy',
    postTemplatesTemplateIdCopyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/templateId/editor',
    postTemplatesTemplateIdEditorHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/templateId/output',
    postTemplatesTemplateIdOutputHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
