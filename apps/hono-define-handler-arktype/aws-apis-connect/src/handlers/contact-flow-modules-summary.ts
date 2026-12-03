import { Hono } from 'hono'
import { getContactFlowModulesSummaryInstanceIdHandler } from '../routes'

export const contactFlowModulesSummaryHandler = new Hono().get(
  '/contact-flow-modules-summary/:InstanceId',
  getContactFlowModulesSummaryInstanceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
