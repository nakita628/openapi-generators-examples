import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { CheckPushRequestSchema } from '../components'

export const checkPushHandler = new Hono().post(
  '/check_push',
  sValidator('json', CheckPushRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
