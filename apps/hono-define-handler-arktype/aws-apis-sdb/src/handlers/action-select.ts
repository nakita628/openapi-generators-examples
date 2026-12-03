import { Hono } from 'hono'
import { getActionSelectHandler, postActionSelectHandler } from '../routes'

export const actionSelectHandler = new Hono()
  .get(
    '/#Action=Select',
    getActionSelectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=Select',
    postActionSelectHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
