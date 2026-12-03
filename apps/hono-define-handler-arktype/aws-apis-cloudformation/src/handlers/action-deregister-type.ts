import { Hono } from 'hono'
import { getActionDeregisterTypeHandler, postActionDeregisterTypeHandler } from '../routes'

export const actionDeregisterTypeHandler = new Hono()
  .get(
    '/#Action=DeregisterType',
    getActionDeregisterTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeregisterType',
    postActionDeregisterTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
