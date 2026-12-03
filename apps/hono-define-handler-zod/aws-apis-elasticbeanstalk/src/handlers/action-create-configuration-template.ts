import { Hono } from 'hono'
import {
  getActionCreateConfigurationTemplateHandler,
  postActionCreateConfigurationTemplateHandler,
} from '../routes'

export const actionCreateConfigurationTemplateHandler = new Hono()
  .get(
    '/#Action=CreateConfigurationTemplate',
    getActionCreateConfigurationTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateConfigurationTemplate',
    postActionCreateConfigurationTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
