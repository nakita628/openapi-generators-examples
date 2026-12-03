import { Hono } from 'hono'
import { getActionValidateTemplateHandler, postActionValidateTemplateHandler } from '../routes'

export const actionValidateTemplateHandler = new Hono()
  .get(
    '/#Action=ValidateTemplate',
    getActionValidateTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ValidateTemplate',
    postActionValidateTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
