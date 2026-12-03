import { Hono } from 'hono'
import {
  postClusterHandler,
  postClusterCalculateHandler,
  getClusterSolutionJobIdHandler,
} from '../routes'

export const clusterHandler = new Hono()
  .post(
    '/cluster',
    postClusterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/cluster/calculate',
    postClusterCalculateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/cluster/solution/:jobId',
    getClusterSolutionJobIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
