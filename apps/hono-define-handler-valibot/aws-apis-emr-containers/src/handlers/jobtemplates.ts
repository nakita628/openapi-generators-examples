import { Hono } from 'hono'
import {
  getJobtemplatesHandler,
  postJobtemplatesHandler,
  getJobtemplatesTemplateIdHandler,
  deleteJobtemplatesTemplateIdHandler,
} from '../routes'

export const jobtemplatesHandler = new Hono()
  .get(
    '/jobtemplates',
    getJobtemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/jobtemplates',
    postJobtemplatesHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/jobtemplates/:templateId',
    getJobtemplatesTemplateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/jobtemplates/:templateId',
    deleteJobtemplatesTemplateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
