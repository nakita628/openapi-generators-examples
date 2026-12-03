import { Hono } from 'hono'
import { getContactFlowsSummaryInstanceIdHandler } from '../routes'

export const contactFlowsSummaryHandler = new Hono().get(
  '/contact-flows-summary/:InstanceId',
  getContactFlowsSummaryInstanceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
