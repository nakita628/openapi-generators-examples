import { Hono } from 'hono'
import {
  getActionAbortEnvironmentUpdateHandler,
  postActionAbortEnvironmentUpdateHandler,
} from '../routes'

export const actionAbortEnvironmentUpdateHandler = new Hono()
  .get(
    '/#Action=AbortEnvironmentUpdate',
    getActionAbortEnvironmentUpdateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AbortEnvironmentUpdate',
    postActionAbortEnvironmentUpdateHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
