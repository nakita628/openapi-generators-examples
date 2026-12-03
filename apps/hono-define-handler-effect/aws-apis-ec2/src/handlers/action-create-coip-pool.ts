import { Hono } from 'hono'
import { getActionCreateCoipPoolHandler, postActionCreateCoipPoolHandler } from '../routes'

export const actionCreateCoipPoolHandler = new Hono()
  .get(
    '/#Action=CreateCoipPool',
    getActionCreateCoipPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateCoipPool',
    postActionCreateCoipPoolHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
