import { Hono } from 'hono'
import { getQueuesSummaryInstanceIdHandler } from '../routes'

export const queuesSummaryHandler = new Hono().get(
  '/queues-summary/:InstanceId',
  getQueuesSummaryInstanceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
