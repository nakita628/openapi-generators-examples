import { Hono } from 'hono'
import {
  getTemplatesHandler,
  postTemplatesHandler,
  getTemplatesIdHandler,
  putTemplatesIdHandler,
  deleteTemplatesIdHandler,
  getTemplatesIdFileHandler,
  postTemplatesIdFillHandler,
} from '../routes'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    getTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates',
    postTemplatesHandler(async (c, { form }) => { throw new Error('Not implemented') }),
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
  .get(
    '/templates/:id/file',
    getTemplatesIdFileHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:id/fill',
    postTemplatesIdFillHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
