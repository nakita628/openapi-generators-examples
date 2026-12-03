import { Hono } from 'hono'
import { getActionGetGroupHandler, postActionGetGroupHandler } from '../routes'

export const actionGetGroupHandler = new Hono()
  .get(
    '/#Action=GetGroup',
    getActionGetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetGroup',
    postActionGetGroupHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
