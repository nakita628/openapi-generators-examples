import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { RebootandFactoryResetRequestSchema } from '../components'

export const rebootHandler = new Hono().post(
  '/reboot',
  tbValidator('json', RebootandFactoryResetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
