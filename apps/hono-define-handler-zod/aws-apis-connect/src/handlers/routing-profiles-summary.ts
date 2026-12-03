import { Hono } from 'hono'
import { getRoutingProfilesSummaryInstanceIdHandler } from '../routes'

export const routingProfilesSummaryHandler = new Hono().get(
  '/routing-profiles-summary/:InstanceId',
  getRoutingProfilesSummaryInstanceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
