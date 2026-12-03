import { Hono } from 'hono'
import { getActionDeleteTemplateHandler, postActionDeleteTemplateHandler } from '../routes'

export const actionDeleteTemplateHandler = new Hono()
  .get(
    '/#Action=DeleteTemplate',
    getActionDeleteTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteTemplate',
    postActionDeleteTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
