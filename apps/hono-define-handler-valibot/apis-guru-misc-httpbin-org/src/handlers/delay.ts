import { Hono } from 'hono'
import {
  getDelayDelayHandler,
  putDelayDelayHandler,
  postDelayDelayHandler,
  deleteDelayDelayHandler,
  patchDelayDelayHandler,
  traceDelayDelayHandler,
} from '../routes'

export const delayHandler = new Hono()
  .get(
    '/delay/:delay',
    getDelayDelayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/delay/:delay',
    putDelayDelayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/delay/:delay',
    postDelayDelayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/delay/:delay',
    deleteDelayDelayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/delay/:delay',
    patchDelayDelayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .on(
    'TRACE',
    '/delay/:delay',
    traceDelayDelayHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
