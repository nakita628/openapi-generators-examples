import { Hono } from 'hono'
import {
  getJobTemplatesJobTemplateIdHandler,
  putJobTemplatesJobTemplateIdHandler,
  deleteJobTemplatesJobTemplateIdHandler,
  getJobTemplatesHandler,
} from '../routes'

export const jobTemplatesHandler = new Hono()
  .get(
    '/job-templates/:jobTemplateId',
    getJobTemplatesJobTemplateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/job-templates/:jobTemplateId',
    putJobTemplatesJobTemplateIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/job-templates/:jobTemplateId',
    deleteJobTemplatesJobTemplateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/job-templates',
    getJobTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
