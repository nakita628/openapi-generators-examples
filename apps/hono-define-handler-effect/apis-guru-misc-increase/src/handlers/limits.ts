import { Hono } from 'hono'
import {
  getLimitsHandler,
  postLimitsHandler,
  getLimitsLimitIdHandler,
  patchLimitsLimitIdHandler,
} from '../routes'

export const limitsHandler = new Hono()
  .get(
    '/limits',
    getLimitsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/limits',
    postLimitsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/limits/:limit_id',
    getLimitsLimitIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/limits/:limit_id',
    patchLimitsLimitIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
