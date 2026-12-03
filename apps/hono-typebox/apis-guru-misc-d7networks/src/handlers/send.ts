import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { SendSMSRequestSchema } from '../components'

export const sendHandler = new Hono().post(
  '/send',
  tbValidator('header', Type.Object({ 'content-type': Type.String(), accept: Type.String() })),
  tbValidator('json', SendSMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
