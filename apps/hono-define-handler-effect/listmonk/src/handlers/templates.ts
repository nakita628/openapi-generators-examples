import { Hono } from 'hono'
import {
  getTemplatesHandler,
  postTemplatesHandler,
  getTemplatesIdHandler,
  putTemplatesIdHandler,
  deleteTemplatesIdHandler,
  postTemplatesPreviewHandler,
  getTemplatesIdPreviewHandler,
  putTemplatesIdDefaultHandler,
} from '../routes'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    getTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates',
    postTemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:id',
    getTemplatesIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/templates/:id',
    putTemplatesIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/templates/:id',
    deleteTemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/preview',
    postTemplatesPreviewHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:id/preview',
    getTemplatesIdPreviewHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/templates/:id/default',
    putTemplatesIdDefaultHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
