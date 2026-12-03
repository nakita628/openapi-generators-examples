import { Hono } from 'hono'
import {
  getActionSetPlatformApplicationAttributesHandler,
  postActionSetPlatformApplicationAttributesHandler,
} from '../routes'

export const actionSetPlatformApplicationAttributesHandler = new Hono()
  .get(
    '/#Action=SetPlatformApplicationAttributes',
    getActionSetPlatformApplicationAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=SetPlatformApplicationAttributes',
    postActionSetPlatformApplicationAttributesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
