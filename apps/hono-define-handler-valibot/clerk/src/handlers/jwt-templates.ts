import { Hono } from 'hono'
import {
  getJwtTemplatesHandler,
  postJwtTemplatesHandler,
  getJwtTemplatesTemplateIdHandler,
  deleteJwtTemplatesTemplateIdHandler,
  patchJwtTemplatesTemplateIdHandler,
} from '../routes'

export const jwtTemplatesHandler = new Hono()
  .get(
    '/jwt_templates',
    getJwtTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jwt_templates',
    postJwtTemplatesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jwt_templates/:template_id',
    getJwtTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/jwt_templates/:template_id',
    deleteJwtTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/jwt_templates/:template_id',
    patchJwtTemplatesTemplateIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
