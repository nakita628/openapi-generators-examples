import { Hono } from 'hono'
import { getActionCreateLoginProfileHandler, postActionCreateLoginProfileHandler } from '../routes'

export const actionCreateLoginProfileHandler = new Hono()
  .get(
    '/#Action=CreateLoginProfile',
    getActionCreateLoginProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateLoginProfile',
    postActionCreateLoginProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
