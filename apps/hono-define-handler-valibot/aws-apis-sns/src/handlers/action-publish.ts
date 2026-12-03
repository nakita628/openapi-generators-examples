import { Hono } from 'hono'
import { getActionPublishHandler, postActionPublishHandler } from '../routes'

export const actionPublishHandler = new Hono()
  .get(
    '/#Action=Publish',
    getActionPublishHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=Publish',
    postActionPublishHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
