import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { ProfileNetworkStatusGetRequestSchema } from '../components'

export const profileHandler = new Hono().post(
  '/profile/network_status/get',
  tbValidator('json', ProfileNetworkStatusGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
