import { Hono } from 'hono'
import {
  getBuildsBuildIdHandler,
  postBuildsBuildIdLogHandler,
  postBuildsBuildIdStartHandler,
} from '../routes'

export const buildsHandler = new Hono()
  .get(
    '/builds/:build_id',
    getBuildsBuildIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/builds/:build_id/log',
    postBuildsBuildIdLogHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/builds/:build_id/start',
    postBuildsBuildIdStartHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
