import { Hono } from 'hono'
import { getActionGetLoginProfileHandler, postActionGetLoginProfileHandler } from '../routes'

export const actionGetLoginProfileHandler = new Hono()
  .get(
    '/#Action=GetLoginProfile',
    getActionGetLoginProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetLoginProfile',
    postActionGetLoginProfileHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
