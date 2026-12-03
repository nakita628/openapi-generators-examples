import { Hono } from 'hono'
import {
  getMetricsStreamOwnerIdHandler,
  putMetricsStreamOwnerIdHandler,
  deleteMetricsStreamOwnerIdHandler,
} from '../routes'

export const metricsStreamHandler = new Hono()
  .get(
    '/metrics-stream/:ownerId',
    getMetricsStreamOwnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/metrics-stream/:ownerId',
    putMetricsStreamOwnerIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/metrics-stream/:ownerId',
    deleteMetricsStreamOwnerIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
