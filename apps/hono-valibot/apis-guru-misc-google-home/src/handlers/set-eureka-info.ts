import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { SetEurekaInfoRequestSchema } from '../components'

export const setEurekaInfoHandler = new Hono().post(
  '/set_eureka_info',
  sValidator('json', SetEurekaInfoRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
