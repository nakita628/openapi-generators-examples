import { Hono } from 'hono'
import {
  getAccountHandler,
  putAccountHandler,
  postAccountHandler,
  getAccountUsageYearMonthTypeHandler,
} from '../routes'

export const accountHandler = new Hono()
  .get(
    '/account',
    getAccountHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account',
    putAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account',
    postAccountHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/account/usage/:year/:month/:type',
    getAccountUsageYearMonthTypeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
