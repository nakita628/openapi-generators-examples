import { Hono } from 'hono'
import { postSetEurekaInfoHandler } from '../routes'

export const setEurekaInfoHandler = new Hono().post(
  '/set_eureka_info',
  postSetEurekaInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
