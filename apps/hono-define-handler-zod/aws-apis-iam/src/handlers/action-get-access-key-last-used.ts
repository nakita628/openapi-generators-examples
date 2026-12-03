import { Hono } from 'hono'
import {
  getActionGetAccessKeyLastUsedHandler,
  postActionGetAccessKeyLastUsedHandler,
} from '../routes'

export const actionGetAccessKeyLastUsedHandler = new Hono()
  .get(
    '/#Action=GetAccessKeyLastUsed',
    getActionGetAccessKeyLastUsedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetAccessKeyLastUsed',
    postActionGetAccessKeyLastUsedHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
