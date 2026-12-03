import { Hono } from 'hono'
import { getActionPublishTypeHandler, postActionPublishTypeHandler } from '../routes'

export const actionPublishTypeHandler = new Hono()
  .get(
    '/#Action=PublishType',
    getActionPublishTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=PublishType',
    postActionPublishTypeHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
