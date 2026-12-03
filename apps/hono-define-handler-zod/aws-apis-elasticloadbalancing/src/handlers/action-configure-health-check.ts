import { Hono } from 'hono'
import {
  getActionConfigureHealthCheckHandler,
  postActionConfigureHealthCheckHandler,
} from '../routes'

export const actionConfigureHealthCheckHandler = new Hono()
  .get(
    '/#Action=ConfigureHealthCheck',
    getActionConfigureHealthCheckHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ConfigureHealthCheck',
    postActionConfigureHealthCheckHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
