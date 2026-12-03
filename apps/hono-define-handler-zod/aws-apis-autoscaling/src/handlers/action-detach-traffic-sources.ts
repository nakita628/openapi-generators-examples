import { Hono } from 'hono'
import {
  getActionDetachTrafficSourcesHandler,
  postActionDetachTrafficSourcesHandler,
} from '../routes'

export const actionDetachTrafficSourcesHandler = new Hono()
  .get(
    '/#Action=DetachTrafficSources',
    getActionDetachTrafficSourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DetachTrafficSources',
    postActionDetachTrafficSourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
