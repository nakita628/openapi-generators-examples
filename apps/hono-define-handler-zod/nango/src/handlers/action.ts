import { Hono } from 'hono'
import { getActionActionIdHandler, postActionTriggerHandler } from '../routes'

export const actionHandler = new Hono()
  .get(
    '/action/:actionId',
    getActionActionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/action/trigger',
    postActionTriggerHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
