import { Hono } from 'hono'
import { getActionUpdateStackHandler, postActionUpdateStackHandler } from '../routes'

export const actionUpdateStackHandler = new Hono()
  .get(
    '/#Action=UpdateStack',
    getActionUpdateStackHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=UpdateStack',
    postActionUpdateStackHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
