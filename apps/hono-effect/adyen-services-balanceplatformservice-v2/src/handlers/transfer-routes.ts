import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { TransferRouteRequestSchema } from '../components'

export const transferRoutesHandler = new Hono().post(
  '/transferRoutes/calculate',
  sValidator('json', Schema.toStandardSchemaV1(TransferRouteRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
