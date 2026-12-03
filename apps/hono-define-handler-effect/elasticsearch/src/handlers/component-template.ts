import { Hono } from 'hono'
import {
  getComponentTemplateNameHandler,
  putComponentTemplateNameHandler,
  postComponentTemplateNameHandler,
  deleteComponentTemplateNameHandler,
  headComponentTemplateNameHandler,
  getComponentTemplateHandler,
} from '../routes'

export const componentTemplateHandler = new Hono()
  .get(
    '/_component_template/:name',
    getComponentTemplateNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_component_template/:name',
    putComponentTemplateNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_component_template/:name',
    postComponentTemplateNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_component_template/:name',
    deleteComponentTemplateNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .on(
    'HEAD',
    '/_component_template/:name',
    headComponentTemplateNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_component_template',
    getComponentTemplateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
