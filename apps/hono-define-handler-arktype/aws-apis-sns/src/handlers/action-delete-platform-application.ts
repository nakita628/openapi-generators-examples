import { Hono } from 'hono'
import {
  getActionDeletePlatformApplicationHandler,
  postActionDeletePlatformApplicationHandler,
} from '../routes'

export const actionDeletePlatformApplicationHandler = new Hono()
  .get(
    '/#Action=DeletePlatformApplication',
    getActionDeletePlatformApplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeletePlatformApplication',
    postActionDeletePlatformApplicationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
