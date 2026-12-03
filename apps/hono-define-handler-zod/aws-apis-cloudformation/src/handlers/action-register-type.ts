import { Hono } from 'hono'
import { getActionRegisterTypeHandler, postActionRegisterTypeHandler } from '../routes'

export const actionRegisterTypeHandler = new Hono()
  .get(
    '/#Action=RegisterType',
    getActionRegisterTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RegisterType',
    postActionRegisterTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
