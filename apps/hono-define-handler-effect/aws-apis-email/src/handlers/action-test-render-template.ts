import { Hono } from 'hono'
import { getActionTestRenderTemplateHandler, postActionTestRenderTemplateHandler } from '../routes'

export const actionTestRenderTemplateHandler = new Hono()
  .get(
    '/#Action=TestRenderTemplate',
    getActionTestRenderTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TestRenderTemplate',
    postActionTestRenderTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
