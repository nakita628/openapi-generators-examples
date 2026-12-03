import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { TransferRouteRequestSchema } from '../components'

export const transferRoutesHandler = new Hono().post(
  '/transferRoutes/calculate',
  sValidator('json', TransferRouteRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
