import { Hono } from 'hono'
import { getActionDeleteStackHandler, postActionDeleteStackHandler } from '../routes'

export const actionDeleteStackHandler = new Hono()
  .get(
    '/#Action=DeleteStack',
    getActionDeleteStackHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteStack',
    postActionDeleteStackHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
