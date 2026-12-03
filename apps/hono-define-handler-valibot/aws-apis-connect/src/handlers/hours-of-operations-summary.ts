import { Hono } from 'hono'
import { getHoursOfOperationsSummaryInstanceIdHandler } from '../routes'

export const hoursOfOperationsSummaryHandler = new Hono().get(
  '/hours-of-operations-summary/:InstanceId',
  getHoursOfOperationsSummaryInstanceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
