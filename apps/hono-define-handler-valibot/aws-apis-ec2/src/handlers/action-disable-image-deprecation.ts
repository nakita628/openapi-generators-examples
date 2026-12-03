import { Hono } from 'hono'
import {
  getActionDisableImageDeprecationHandler,
  postActionDisableImageDeprecationHandler,
} from '../routes'

export const actionDisableImageDeprecationHandler = new Hono()
  .get(
    '/#Action=DisableImageDeprecation',
    getActionDisableImageDeprecationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DisableImageDeprecation',
    postActionDisableImageDeprecationHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
