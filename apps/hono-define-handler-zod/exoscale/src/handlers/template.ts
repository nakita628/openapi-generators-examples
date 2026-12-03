import { Hono } from 'hono'
import {
  getTemplateIdHandler,
  putTemplateIdHandler,
  postTemplateIdHandler,
  deleteTemplateIdHandler,
  getTemplateHandler,
  postTemplateHandler,
} from '../routes'

export const templateHandler = new Hono()
  .get(
    '/template/:id',
    getTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/template/:id',
    putTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/template/:id',
    postTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/template/:id',
    deleteTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/template',
    getTemplateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/template',
    postTemplateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
