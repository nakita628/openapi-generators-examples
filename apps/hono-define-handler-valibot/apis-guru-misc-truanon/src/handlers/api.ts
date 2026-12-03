import { Hono } from 'hono'
import { getApiGetProfileHandler, getApiRequestTokenHandler } from '../routes'

export const apiHandler = new Hono()
  .get(
    '/api/get_profile',
    getApiGetProfileHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/api/request_token',
    getApiRequestTokenHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
