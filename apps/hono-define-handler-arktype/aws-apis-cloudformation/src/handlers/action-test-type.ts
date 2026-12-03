import { Hono } from 'hono'
import { getActionTestTypeHandler, postActionTestTypeHandler } from '../routes'

export const actionTestTypeHandler = new Hono()
  .get(
    '/#Action=TestType',
    getActionTestTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=TestType',
    postActionTestTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
