import { Hono } from 'hono'
import {
  getActionCreatePlatformVersionHandler,
  postActionCreatePlatformVersionHandler,
} from '../routes'

export const actionCreatePlatformVersionHandler = new Hono()
  .get(
    '/#Action=CreatePlatformVersion',
    getActionCreatePlatformVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreatePlatformVersion',
    postActionCreatePlatformVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
