import { Hono } from 'hono'
import { getActionListTemplatesHandler, postActionListTemplatesHandler } from '../routes'

export const actionListTemplatesHandler = new Hono()
  .get(
    '/#Action=ListTemplates',
    getActionListTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListTemplates',
    postActionListTemplatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
