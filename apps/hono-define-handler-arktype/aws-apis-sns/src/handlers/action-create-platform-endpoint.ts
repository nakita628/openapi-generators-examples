import { Hono } from 'hono'
import {
  getActionCreatePlatformEndpointHandler,
  postActionCreatePlatformEndpointHandler,
} from '../routes'

export const actionCreatePlatformEndpointHandler = new Hono()
  .get(
    '/#Action=CreatePlatformEndpoint',
    getActionCreatePlatformEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreatePlatformEndpoint',
    postActionCreatePlatformEndpointHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
