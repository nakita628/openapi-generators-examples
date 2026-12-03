import { Hono } from 'hono'
import { getHooksIntegrationIdTokenHandler, postHooksIntegrationIdTokenHandler } from '../routes'

export const hooksHandler = new Hono()
  .get(
    '/hooks/:integrationId/:token',
    getHooksIntegrationIdTokenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/hooks/:integrationId/:token',
    postHooksIntegrationIdTokenHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
