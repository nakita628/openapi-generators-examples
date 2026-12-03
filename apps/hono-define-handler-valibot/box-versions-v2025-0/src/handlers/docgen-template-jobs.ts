import { Hono } from 'hono'
import { getDocgenTemplateJobsTemplateIdHandler } from '../routes'

export const docgenTemplateJobsHandler = new Hono().get(
  '/docgen_template_jobs/:template_id',
  getDocgenTemplateJobsTemplateIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
