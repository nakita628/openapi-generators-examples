import { Hono } from 'hono'
import { getActionGetFederationTokenHandler, postActionGetFederationTokenHandler } from '../routes'

export const actionGetFederationTokenHandler = new Hono()
  .get(
    '/#Action=GetFederationToken',
    getActionGetFederationTokenHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetFederationToken',
    postActionGetFederationTokenHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
