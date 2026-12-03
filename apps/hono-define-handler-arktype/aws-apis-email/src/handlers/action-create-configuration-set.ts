import { Hono } from 'hono'
import {
  getActionCreateConfigurationSetHandler,
  postActionCreateConfigurationSetHandler,
} from '../routes'

export const actionCreateConfigurationSetHandler = new Hono()
  .get(
    '/#Action=CreateConfigurationSet',
    getActionCreateConfigurationSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateConfigurationSet',
    postActionCreateConfigurationSetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
