import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { CheckPushRequestSchema } from '../components'

export const checkPushHandler = new Hono().post(
  '/check_push',
  tbValidator('json', CheckPushRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
