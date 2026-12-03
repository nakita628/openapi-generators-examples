import { Hono } from 'hono'
import {
  getActionEnableImageDeprecationHandler,
  postActionEnableImageDeprecationHandler,
} from '../routes'

export const actionEnableImageDeprecationHandler = new Hono()
  .get(
    '/#Action=EnableImageDeprecation',
    getActionEnableImageDeprecationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=EnableImageDeprecation',
    postActionEnableImageDeprecationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
