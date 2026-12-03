import { Hono } from 'hono'
import {
  getActionUpdateConfigurationTemplateHandler,
  postActionUpdateConfigurationTemplateHandler,
} from '../routes'

export const actionUpdateConfigurationTemplateHandler = new Hono()
  .get(
    '/#Action=UpdateConfigurationTemplate',
    getActionUpdateConfigurationTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateConfigurationTemplate',
    postActionUpdateConfigurationTemplateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
