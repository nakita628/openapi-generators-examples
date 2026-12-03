import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { TransferRouteRequestSchema } from '../components'

export const transferRoutesHandler = new Hono().post(
  '/transferRoutes/calculate',
  tbValidator('json', TransferRouteRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
