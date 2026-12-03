import { Hono } from 'hono'
import {
  getTemplateNameHandler,
  putTemplateNameHandler,
  postTemplateNameHandler,
  deleteTemplateNameHandler,
  headTemplateNameHandler,
  getTemplateHandler,
} from '../routes'

export const templateHandler = new Hono()
  .get(
    '/_template/:name',
    getTemplateNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_template/:name',
    putTemplateNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_template/:name',
    postTemplateNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_template/:name',
    deleteTemplateNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/_template/:name',
    headTemplateNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_template',
    getTemplateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
