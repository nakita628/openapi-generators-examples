import { Hono } from 'hono'
import {
  getActionDeleteConfigurationTemplateHandler,
  postActionDeleteConfigurationTemplateHandler,
} from '../routes'

export const actionDeleteConfigurationTemplateHandler = new Hono()
  .get(
    '/#Action=DeleteConfigurationTemplate',
    getActionDeleteConfigurationTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteConfigurationTemplate',
    postActionDeleteConfigurationTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
