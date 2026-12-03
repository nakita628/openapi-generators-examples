import { Hono } from 'hono'
import {
  getActionDeleteConfigurationSetHandler,
  postActionDeleteConfigurationSetHandler,
} from '../routes'

export const actionDeleteConfigurationSetHandler = new Hono()
  .get(
    '/#Action=DeleteConfigurationSet',
    getActionDeleteConfigurationSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteConfigurationSet',
    postActionDeleteConfigurationSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
