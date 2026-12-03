import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { RebootandFactoryResetRequestSchema } from '../components'

export const rebootHandler = new Hono().post(
  '/reboot',
  sValidator('json', RebootandFactoryResetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
