import { Hono } from 'hono'
import { getTemplatesEmailInfoHandler, getTemplatesEmailListHandler } from '../routes'

export const templatesHandler = new Hono()
  .get(
    '/templates/email/info',
    getTemplatesEmailInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/templates/email/list',
    getTemplatesEmailListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
