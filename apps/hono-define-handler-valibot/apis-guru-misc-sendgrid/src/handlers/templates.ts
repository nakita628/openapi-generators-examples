import { Hono } from 'hono'
import {
  getTemplatesHandler,
  postTemplatesHandler,
  getTemplatesTemplateIdHandler,
  postTemplatesTemplateIdHandler,
  deleteTemplatesTemplateIdHandler,
  patchTemplatesTemplateIdHandler,
  postTemplatesTemplateIdVersionsHandler,
  getTemplatesTemplateIdVersionsVersionIdHandler,
  deleteTemplatesTemplateIdVersionsVersionIdHandler,
  patchTemplatesTemplateIdVersionsVersionIdHandler,
  postTemplatesTemplateIdVersionsVersionIdActivateHandler,
} from '../routes'

export const templatesHandler = new Hono()
  .get(
    '/templates',
    getTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates',
    postTemplatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:template_id',
    getTemplatesTemplateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:template_id',
    postTemplatesTemplateIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/templates/:template_id',
    deleteTemplatesTemplateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/templates/:template_id',
    patchTemplatesTemplateIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:template_id/versions',
    postTemplatesTemplateIdVersionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/:template_id/versions/:version_id',
    getTemplatesTemplateIdVersionsVersionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/templates/:template_id/versions/:version_id',
    deleteTemplatesTemplateIdVersionsVersionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/templates/:template_id/versions/:version_id',
    patchTemplatesTemplateIdVersionsVersionIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/:template_id/versions/:version_id/activate',
    postTemplatesTemplateIdVersionsVersionIdActivateHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
