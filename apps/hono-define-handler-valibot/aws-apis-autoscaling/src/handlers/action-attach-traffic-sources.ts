import { Hono } from 'hono'
import {
  getActionAttachTrafficSourcesHandler,
  postActionAttachTrafficSourcesHandler,
} from '../routes'

export const actionAttachTrafficSourcesHandler = new Hono()
  .get(
    '/#Action=AttachTrafficSources',
    getActionAttachTrafficSourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=AttachTrafficSources',
    postActionAttachTrafficSourcesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
