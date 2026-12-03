import { Hono } from 'hono'
import { getActionUpdateTemplateHandler, postActionUpdateTemplateHandler } from '../routes'

export const actionUpdateTemplateHandler = new Hono()
  .get(
    '/#Action=UpdateTemplate',
    getActionUpdateTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateTemplate',
    postActionUpdateTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
