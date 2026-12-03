import { Hono } from 'hono'
import { getUsersSummaryInstanceIdHandler } from '../routes'

export const usersSummaryHandler = new Hono().get(
  '/users-summary/:InstanceId',
  getUsersSummaryInstanceIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
)
