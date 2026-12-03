import { Hono } from 'hono'
import {
  getTemplatesTmplIdVersionsVrsnIdHandler,
  postTemplatesTmplIdVersionsVrsnIdHandler,
  deleteTemplatesTmplIdVersionsVrsnIdHandler,
  getTemplatesTmplIdVersionsHandler,
  postTemplatesTmplIdVersionsHandler,
  getTemplatesTmplIdHandler,
  postTemplatesTmplIdHandler,
  deleteTemplatesTmplIdHandler,
  getTemplatesHandler,
  postTemplatesHandler,
} from '../routes'

export const templatesHandler = new Hono()
  .get(
    '/templates/:tmpl_id/versions/:vrsn_id',
    getTemplatesTmplIdVersionsVrsnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:tmpl_id/versions/:vrsn_id',
    postTemplatesTmplIdVersionsVrsnIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/templates/:tmpl_id/versions/:vrsn_id',
    deleteTemplatesTmplIdVersionsVrsnIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:tmpl_id/versions',
    getTemplatesTmplIdVersionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:tmpl_id/versions',
    postTemplatesTmplIdVersionsHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:tmpl_id',
    getTemplatesTmplIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:tmpl_id',
    postTemplatesTmplIdHandler(async (c, { param, form, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/templates/:tmpl_id',
    deleteTemplatesTmplIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates',
    getTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates',
    postTemplatesHandler(async (c, { form, json }) => { throw new Error('Not implemented') }),
  )
