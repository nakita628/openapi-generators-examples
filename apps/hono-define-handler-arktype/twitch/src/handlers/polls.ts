import { Hono } from 'hono'
import { getPollsHandler, postPollsHandler, patchPollsHandler } from '../routes'

export const pollsHandler = new Hono()
  .get(
    '/polls',
    getPollsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/polls',
    postPollsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/polls',
    patchPollsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
