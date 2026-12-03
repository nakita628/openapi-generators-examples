import { Hono } from 'hono'
import {
  getActionDeletePlatformVersionHandler,
  postActionDeletePlatformVersionHandler,
} from '../routes'

export const actionDeletePlatformVersionHandler = new Hono()
  .get(
    '/#Action=DeletePlatformVersion',
    getActionDeletePlatformVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeletePlatformVersion',
    postActionDeletePlatformVersionHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
