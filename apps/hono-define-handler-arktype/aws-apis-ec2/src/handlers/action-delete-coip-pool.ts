import { Hono } from 'hono'
import { getActionDeleteCoipPoolHandler, postActionDeleteCoipPoolHandler } from '../routes'

export const actionDeleteCoipPoolHandler = new Hono()
  .get(
    '/#Action=DeleteCoipPool',
    getActionDeleteCoipPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteCoipPool',
    postActionDeleteCoipPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
