import { Hono } from 'hono'
import { getUserFederateInstanceIdHandler } from '../routes'

export const userHandler = new Hono().get(
  '/user/federate/:InstanceId',
  getUserFederateInstanceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
)
