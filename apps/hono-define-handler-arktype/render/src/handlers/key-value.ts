import { Hono } from 'hono'
import {
  getKeyValueHandler,
  postKeyValueHandler,
  getKeyValueRedisIdHandler,
  deleteKeyValueRedisIdHandler,
  patchKeyValueRedisIdHandler,
  getKeyValueRedisIdConnectionInfoHandler,
  postKeyValueRedisIdSuspendHandler,
  postKeyValueRedisIdResumeHandler,
} from '../routes'

export const keyValueHandler = new Hono()
  .get(
    '/key-value',
    getKeyValueHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/key-value',
    postKeyValueHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/key-value/:redisId',
    getKeyValueRedisIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/key-value/:redisId',
    deleteKeyValueRedisIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/key-value/:redisId',
    patchKeyValueRedisIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/key-value/:redisId/connection-info',
    getKeyValueRedisIdConnectionInfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/key-value/:redisId/suspend',
    postKeyValueRedisIdSuspendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/key-value/:redisId/resume',
    postKeyValueRedisIdResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
