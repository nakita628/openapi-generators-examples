import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { SetEurekaInfoRequestSchema } from '../components'

export const setEurekaInfoHandler = new Hono().post(
  '/set_eureka_info',
  tbValidator('json', SetEurekaInfoRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
