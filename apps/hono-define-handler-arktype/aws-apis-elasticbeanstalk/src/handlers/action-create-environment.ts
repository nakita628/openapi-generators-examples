import { Hono } from 'hono'
import { getActionCreateEnvironmentHandler, postActionCreateEnvironmentHandler } from '../routes'

export const actionCreateEnvironmentHandler = new Hono()
  .get(
    '/#Action=CreateEnvironment',
    getActionCreateEnvironmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateEnvironment',
    postActionCreateEnvironmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
