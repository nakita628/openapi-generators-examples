import { Hono } from 'hono'
import { getActionUpdateEnvironmentHandler, postActionUpdateEnvironmentHandler } from '../routes'

export const actionUpdateEnvironmentHandler = new Hono()
  .get(
    '/#Action=UpdateEnvironment',
    getActionUpdateEnvironmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateEnvironment',
    postActionUpdateEnvironmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
