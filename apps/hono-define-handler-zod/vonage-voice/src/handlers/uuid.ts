import { Hono } from 'hono'
import {
  getUuidHandler,
  putUuidHandler,
  putUuidDtmfHandler,
  putUuidStreamHandler,
  deleteUuidStreamHandler,
  putUuidTalkHandler,
  deleteUuidTalkHandler,
} from '../routes'

export const uuidHandler = new Hono()
  .get(
    '/:uuid',
    getUuidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:uuid',
    putUuidHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:uuid/dtmf',
    putUuidDtmfHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:uuid/stream',
    putUuidStreamHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:uuid/stream',
    deleteUuidStreamHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/:uuid/talk',
    putUuidTalkHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/:uuid/talk',
    deleteUuidTalkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
