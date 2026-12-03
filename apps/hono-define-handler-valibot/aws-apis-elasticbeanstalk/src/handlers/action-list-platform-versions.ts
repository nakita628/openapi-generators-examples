import { Hono } from 'hono'
import {
  getActionListPlatformVersionsHandler,
  postActionListPlatformVersionsHandler,
} from '../routes'

export const actionListPlatformVersionsHandler = new Hono()
  .get(
    '/#Action=ListPlatformVersions',
    getActionListPlatformVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListPlatformVersions',
    postActionListPlatformVersionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
