import { Hono } from 'hono'
import { getActionDeleteCoipCidrHandler, postActionDeleteCoipCidrHandler } from '../routes'

export const actionDeleteCoipCidrHandler = new Hono()
  .get(
    '/#Action=DeleteCoipCidr',
    getActionDeleteCoipCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteCoipCidr',
    postActionDeleteCoipCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
