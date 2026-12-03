import { Hono } from 'hono'
import {
  getV1StatusClusterHandler,
  getV1HealthHandler,
  getV1TasksHandler,
  postV1TasksHandler,
  getV1TasksNameHandler,
  deleteV1TasksNameHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/status/cluster',
    getV1StatusClusterHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/health',
    getV1HealthHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tasks',
    getV1TasksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/tasks',
    postV1TasksHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/tasks/:name',
    getV1TasksNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/tasks/:name',
    deleteV1TasksNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
