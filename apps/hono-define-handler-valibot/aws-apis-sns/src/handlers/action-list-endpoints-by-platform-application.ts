import { Hono } from 'hono'
import {
  getActionListEndpointsByPlatformApplicationHandler,
  postActionListEndpointsByPlatformApplicationHandler,
} from '../routes'

export const actionListEndpointsByPlatformApplicationHandler = new Hono()
  .get(
    '/#Action=ListEndpointsByPlatformApplication',
    getActionListEndpointsByPlatformApplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListEndpointsByPlatformApplication',
    postActionListEndpointsByPlatformApplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
