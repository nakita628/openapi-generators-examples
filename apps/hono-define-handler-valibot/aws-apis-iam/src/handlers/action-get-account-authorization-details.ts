import { Hono } from 'hono'
import {
  getActionGetAccountAuthorizationDetailsHandler,
  postActionGetAccountAuthorizationDetailsHandler,
} from '../routes'

export const actionGetAccountAuthorizationDetailsHandler = new Hono()
  .get(
    '/#Action=GetAccountAuthorizationDetails',
    getActionGetAccountAuthorizationDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetAccountAuthorizationDetails',
    postActionGetAccountAuthorizationDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
