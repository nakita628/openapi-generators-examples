import { Hono } from 'hono'
import { getSignTemplatesHandler, getSignTemplatesTemplateIdHandler } from '../routes'

export const signTemplatesHandler = new Hono()
  .get(
    '/sign_templates',
    getSignTemplatesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/sign_templates/:template_id',
    getSignTemplatesTemplateIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
