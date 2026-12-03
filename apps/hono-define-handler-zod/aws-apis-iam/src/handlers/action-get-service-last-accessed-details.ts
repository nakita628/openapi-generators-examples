import { Hono } from 'hono'
import {
  getActionGetServiceLastAccessedDetailsHandler,
  postActionGetServiceLastAccessedDetailsHandler,
} from '../routes'

export const actionGetServiceLastAccessedDetailsHandler = new Hono()
  .get(
    '/#Action=GetServiceLastAccessedDetails',
    getActionGetServiceLastAccessedDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetServiceLastAccessedDetails',
    postActionGetServiceLastAccessedDetailsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
