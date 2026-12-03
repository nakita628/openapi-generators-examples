import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { BulkSMSRequestSchema } from '../components'

export const sendbatchHandler = new Hono().post(
  '/sendbatch',
  tbValidator('header', Type.Object({ 'content-type': Type.String(), accept: Type.String() })),
  tbValidator('json', BulkSMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
