import { Hono } from 'hono'
import { getActionListTypesHandler, postActionListTypesHandler } from '../routes'

export const actionListTypesHandler = new Hono()
  .get(
    '/#Action=ListTypes',
    getActionListTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListTypes',
    postActionListTypesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
