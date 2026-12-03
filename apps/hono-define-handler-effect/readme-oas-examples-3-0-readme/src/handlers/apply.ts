import { Hono } from 'hono'
import { getApplyHandler, postApplyHandler } from '../routes'

export const applyHandler = new Hono()
  .get(
    '/apply',
    getApplyHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/apply',
    postApplyHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
