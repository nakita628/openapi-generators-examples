import { Hono } from 'hono'
import { getActionCreateCoipCidrHandler, postActionCreateCoipCidrHandler } from '../routes'

export const actionCreateCoipCidrHandler = new Hono()
  .get(
    '/#Action=CreateCoipCidr',
    getActionCreateCoipCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateCoipCidr',
    postActionCreateCoipCidrHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
