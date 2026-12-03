import { Hono } from 'hono'
import { getActionDeleteApplicationHandler, postActionDeleteApplicationHandler } from '../routes'

export const actionDeleteApplicationHandler = new Hono()
  .get(
    '/#Action=DeleteApplication',
    getActionDeleteApplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteApplication',
    postActionDeleteApplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
