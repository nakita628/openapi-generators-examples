import { Hono } from 'hono'
import { getActionGetTemplateHandler, postActionGetTemplateHandler } from '../routes'

export const actionGetTemplateHandler = new Hono()
  .get(
    '/#Action=GetTemplate',
    getActionGetTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetTemplate',
    postActionGetTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
