import { Hono } from 'hono'
import { getActionDeleteFleetsHandler, postActionDeleteFleetsHandler } from '../routes'

export const actionDeleteFleetsHandler = new Hono()
  .get(
    '/#Action=DeleteFleets',
    getActionDeleteFleetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteFleets',
    postActionDeleteFleetsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
