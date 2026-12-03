import { Hono } from 'hono'
import {
  getCcrAutoFollowNameHandler,
  putCcrAutoFollowNameHandler,
  deleteCcrAutoFollowNameHandler,
  getCcrAutoFollowHandler,
  postCcrAutoFollowNamePauseHandler,
  postCcrAutoFollowNameResumeHandler,
  getCcrStatsHandler,
} from '../routes'

export const ccrHandler = new Hono()
  .get(
    '/_ccr/auto_follow/:name',
    getCcrAutoFollowNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/_ccr/auto_follow/:name',
    putCcrAutoFollowNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/_ccr/auto_follow/:name',
    deleteCcrAutoFollowNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ccr/auto_follow',
    getCcrAutoFollowHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ccr/auto_follow/:name/pause',
    postCcrAutoFollowNamePauseHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/_ccr/auto_follow/:name/resume',
    postCcrAutoFollowNameResumeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/_ccr/stats',
    getCcrStatsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
