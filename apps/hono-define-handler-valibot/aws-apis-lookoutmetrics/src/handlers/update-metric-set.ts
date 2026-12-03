import { Hono } from 'hono'
import { postUpdateMetricSetHandler } from '../routes'

export const updateMetricSetHandler = new Hono().post(
  '/UpdateMetricSet',
  postUpdateMetricSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
