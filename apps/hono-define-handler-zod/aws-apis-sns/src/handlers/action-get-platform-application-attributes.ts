import { Hono } from 'hono'
import {
  getActionGetPlatformApplicationAttributesHandler,
  postActionGetPlatformApplicationAttributesHandler,
} from '../routes'

export const actionGetPlatformApplicationAttributesHandler = new Hono()
  .get(
    '/#Action=GetPlatformApplicationAttributes',
    getActionGetPlatformApplicationAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=GetPlatformApplicationAttributes',
    postActionGetPlatformApplicationAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
