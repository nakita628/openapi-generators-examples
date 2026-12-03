import { Hono } from 'hono'
import { getActionRejectDataShareHandler, postActionRejectDataShareHandler } from '../routes'

export const actionRejectDataShareHandler = new Hono()
  .get(
    '/#Action=RejectDataShare',
    getActionRejectDataShareHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=RejectDataShare',
    postActionRejectDataShareHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
