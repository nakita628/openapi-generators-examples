import { Hono } from 'hono'
import { getActionDeleteLoginProfileHandler, postActionDeleteLoginProfileHandler } from '../routes'

export const actionDeleteLoginProfileHandler = new Hono()
  .get(
    '/#Action=DeleteLoginProfile',
    getActionDeleteLoginProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteLoginProfile',
    postActionDeleteLoginProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
