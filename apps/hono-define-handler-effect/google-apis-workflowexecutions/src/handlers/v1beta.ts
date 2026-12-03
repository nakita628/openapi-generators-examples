import { Hono } from 'hono'
import {
  getV1betaNameHandler,
  postV1betaNameCancelHandler,
  getV1betaParentExecutionsHandler,
  postV1betaParentExecutionsHandler,
} from '../routes'

export const v1betaHandler = new Hono()
  .get(
    '/v1beta/:name',
    getV1betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:name:cancel',
    postV1betaNameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta/:parent/executions',
    getV1betaParentExecutionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta/:parent/executions',
    postV1betaParentExecutionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
