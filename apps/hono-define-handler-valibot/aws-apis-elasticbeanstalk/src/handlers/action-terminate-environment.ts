import { Hono } from 'hono'
import {
  getActionTerminateEnvironmentHandler,
  postActionTerminateEnvironmentHandler,
} from '../routes'

export const actionTerminateEnvironmentHandler = new Hono()
  .get(
    '/#Action=TerminateEnvironment',
    getActionTerminateEnvironmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TerminateEnvironment',
    postActionTerminateEnvironmentHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
