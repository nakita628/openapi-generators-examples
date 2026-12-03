import { Hono } from 'hono'
import { postVrpHandler, postVrpOptimizeHandler, getVrpSolutionJobIdHandler } from '../routes'

export const vrpHandler = new Hono()
  .post(
    '/vrp',
    postVrpHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/vrp/optimize',
    postVrpOptimizeHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/vrp/solution/:jobId',
    getVrpSolutionJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
