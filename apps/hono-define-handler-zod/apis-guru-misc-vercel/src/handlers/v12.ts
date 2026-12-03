import { Hono } from 'hono'
import { patchV12DeploymentsIdCancelHandler } from '../routes'

export const v12Handler = new Hono().patch(
  '/v12/deployments/:id/cancel',
  patchV12DeploymentsIdCancelHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
)
