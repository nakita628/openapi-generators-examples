import { Hono } from 'hono'
import {
  getV1beta1DomainsHandler,
  getV1beta1NameHandler,
  getV1beta1ParentTrafficStatsHandler,
} from '../routes'

export const v1beta1Handler = new Hono()
  .get(
    '/v1beta1/domains',
    getV1beta1DomainsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:name',
    getV1beta1NameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta1/:parent/trafficStats',
    getV1beta1ParentTrafficStatsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
