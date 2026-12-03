import { Hono } from 'hono'
import { postCreateMetricSetHandler } from '../routes'

export const createMetricSetHandler = new Hono().post(
  '/CreateMetricSet',
  postCreateMetricSetHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
)
