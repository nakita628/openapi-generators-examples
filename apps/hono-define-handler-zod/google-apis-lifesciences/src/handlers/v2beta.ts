import { Hono } from 'hono'
import {
  getV2betaNameHandler,
  getV2betaNameLocationsHandler,
  getV2betaNameOperationsHandler,
  postV2betaNameCancelHandler,
  postV2betaParentPipelinesRunHandler,
} from '../routes'

export const v2betaHandler = new Hono()
  .get(
    '/v2beta/:name',
    getV2betaNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta/:name/locations',
    getV2betaNameLocationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v2beta/:name/operations',
    getV2betaNameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:name:cancel',
    postV2betaNameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v2beta/:parent/pipelines:run',
    postV2betaParentPipelinesRunHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
