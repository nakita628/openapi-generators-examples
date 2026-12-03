import { Hono } from 'hono'
import {
  getDocgenTemplatesHandler,
  postDocgenTemplatesHandler,
  getDocgenTemplatesTemplateIdHandler,
  deleteDocgenTemplatesTemplateIdHandler,
  getDocgenTemplatesTemplateIdTagsHandler,
} from '../routes'

export const docgenTemplatesHandler = new Hono()
  .get(
    '/docgen_templates',
    getDocgenTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/docgen_templates',
    postDocgenTemplatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/docgen_templates/:template_id',
    getDocgenTemplatesTemplateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/docgen_templates/:template_id',
    deleteDocgenTemplatesTemplateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/docgen_templates/:template_id/tags',
    getDocgenTemplatesTemplateIdTagsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
