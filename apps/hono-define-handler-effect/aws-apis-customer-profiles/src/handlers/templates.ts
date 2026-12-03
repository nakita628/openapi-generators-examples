import { Hono } from 'hono'
import { getTemplatesTemplateIdHandler, getTemplatesHandler } from '../routes'

export const templatesHandler = new Hono()
  .get(
    '/templates/:TemplateId',
    getTemplatesTemplateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates',
    getTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
