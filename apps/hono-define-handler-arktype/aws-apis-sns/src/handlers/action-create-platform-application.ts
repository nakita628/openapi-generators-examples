import { Hono } from 'hono'
import {
  getActionCreatePlatformApplicationHandler,
  postActionCreatePlatformApplicationHandler,
} from '../routes'

export const actionCreatePlatformApplicationHandler = new Hono()
  .get(
    '/#Action=CreatePlatformApplication',
    getActionCreatePlatformApplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreatePlatformApplication',
    postActionCreatePlatformApplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
