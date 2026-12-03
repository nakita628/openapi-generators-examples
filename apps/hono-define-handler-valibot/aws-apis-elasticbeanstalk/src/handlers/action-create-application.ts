import { Hono } from 'hono'
import { getActionCreateApplicationHandler, postActionCreateApplicationHandler } from '../routes'

export const actionCreateApplicationHandler = new Hono()
  .get(
    '/#Action=CreateApplication',
    getActionCreateApplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateApplication',
    postActionCreateApplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
