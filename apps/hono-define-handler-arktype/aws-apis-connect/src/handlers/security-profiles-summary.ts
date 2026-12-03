import { Hono } from 'hono'
import { getSecurityProfilesSummaryInstanceIdHandler } from '../routes'

export const securityProfilesSummaryHandler = new Hono().get(
  '/security-profiles-summary/:InstanceId',
  getSecurityProfilesSummaryInstanceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
