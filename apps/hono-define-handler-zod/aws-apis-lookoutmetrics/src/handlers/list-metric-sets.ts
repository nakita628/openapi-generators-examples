import { Hono } from 'hono'
import { postListMetricSetsHandler } from '../routes'

export const listMetricSetsHandler = new Hono().post(
  '/ListMetricSets',
  postListMetricSetsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
)
