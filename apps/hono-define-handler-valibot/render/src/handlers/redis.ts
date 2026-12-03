import { Hono } from 'hono'
import {
  getRedisHandler,
  postRedisHandler,
  getRedisRedisIdHandler,
  deleteRedisRedisIdHandler,
  patchRedisRedisIdHandler,
  getRedisRedisIdConnectionInfoHandler,
  postRedisRedisIdSuspendHandler,
  postRedisRedisIdResumeHandler,
} from '../routes'

export const redisHandler = new Hono()
  .get(
    '/redis',
    getRedisHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/redis',
    postRedisHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/redis/:redisId',
    getRedisRedisIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/redis/:redisId',
    deleteRedisRedisIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/redis/:redisId',
    patchRedisRedisIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/redis/:redisId/connection-info',
    getRedisRedisIdConnectionInfoHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/redis/:redisId/suspend',
    postRedisRedisIdSuspendHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/redis/:redisId/resume',
    postRedisRedisIdResumeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
