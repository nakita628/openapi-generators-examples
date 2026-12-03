import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ProfileNetworkStatusGetRequestSchema } from '../components'

export const profileHandler = new Hono().post(
  '/profile/network_status/get',
  sValidator('json', Schema.toStandardSchemaV1(ProfileNetworkStatusGetRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
