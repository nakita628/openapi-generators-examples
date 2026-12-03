import { Hono } from 'hono'
import {
  postCanaryHandler,
  getCanaryNameHandler,
  deleteCanaryNameHandler,
  patchCanaryNameHandler,
  postCanaryNameRunsHandler,
  postCanaryNameStartHandler,
  postCanaryNameStopHandler,
} from '../routes'

export const canaryHandler = new Hono()
  .post(
    '/canary',
    postCanaryHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/canary/:name',
    getCanaryNameHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/canary/:name',
    deleteCanaryNameHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/canary/:name',
    patchCanaryNameHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/canary/:name/runs',
    postCanaryNameRunsHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/canary/:name/start',
    postCanaryNameStartHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/canary/:name/stop',
    postCanaryNameStopHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
