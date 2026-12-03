import { Hono } from 'hono'
import { getManagedJobTemplatesTemplateNameHandler, getManagedJobTemplatesHandler } from '../routes'

export const managedJobTemplatesHandler = new Hono()
  .get(
    '/managed-job-templates/:templateName',
    getManagedJobTemplatesTemplateNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/managed-job-templates',
    getManagedJobTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
