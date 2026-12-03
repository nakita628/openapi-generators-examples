import { Hono } from 'hono'
import { getActionCancelUpdateStackHandler, postActionCancelUpdateStackHandler } from '../routes'

export const actionCancelUpdateStackHandler = new Hono()
  .get(
    '/#Action=CancelUpdateStack',
    getActionCancelUpdateStackHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CancelUpdateStack',
    postActionCancelUpdateStackHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
