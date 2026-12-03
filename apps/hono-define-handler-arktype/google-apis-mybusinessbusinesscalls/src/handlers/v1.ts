import { Hono } from 'hono'
import {
  getV1NameHandler,
  patchV1NameHandler,
  getV1ParentBusinesscallsinsightsHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/:name',
    getV1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/:name',
    patchV1NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/:parent/businesscallsinsights',
    getV1ParentBusinesscallsinsightsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
