import { Hono } from 'hono'
import {
  getTemplatesHandler,
  postTemplatesHandler,
  getTemplatesIdHandler,
  putTemplatesIdHandler,
  deleteTemplatesIdHandler,
  postTemplatesIdRenderHandler,
  getTemplatesFieldsHandler,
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
    getTemplatesIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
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
    '/templates/:id/render',
    postTemplatesIdRenderHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/fields',
    getTemplatesFieldsHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
