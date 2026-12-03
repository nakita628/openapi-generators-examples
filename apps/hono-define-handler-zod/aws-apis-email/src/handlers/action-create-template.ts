import { Hono } from 'hono'
import { getActionCreateTemplateHandler, postActionCreateTemplateHandler } from '../routes'

export const actionCreateTemplateHandler = new Hono()
  .get(
    '/#Action=CreateTemplate',
    getActionCreateTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateTemplate',
    postActionCreateTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
