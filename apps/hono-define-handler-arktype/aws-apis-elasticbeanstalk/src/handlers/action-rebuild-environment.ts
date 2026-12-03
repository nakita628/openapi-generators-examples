import { Hono } from 'hono'
import { getActionRebuildEnvironmentHandler, postActionRebuildEnvironmentHandler } from '../routes'

export const actionRebuildEnvironmentHandler = new Hono()
  .get(
    '/#Action=RebuildEnvironment',
    getActionRebuildEnvironmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RebuildEnvironment',
    postActionRebuildEnvironmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
