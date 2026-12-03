import { Hono } from 'hono'
import { getActionDeregisterImageHandler, postActionDeregisterImageHandler } from '../routes'

export const actionDeregisterImageHandler = new Hono()
  .get(
    '/#Action=DeregisterImage',
    getActionDeregisterImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeregisterImage',
    postActionDeregisterImageHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
