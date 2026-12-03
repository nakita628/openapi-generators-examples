import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  RegisterAccountRequestBodySchema,
  RequestCodeRequestBodySchema,
  SetShardsRequestBodySchema,
} from '../components'

export const accountHandler = new Hono()
  .post('/account', sValidator('json', RequestCodeRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/account/shards', sValidator('json', SetShardsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/account/verify', sValidator('json', RegisterAccountRequestBodySchema), (c) => { throw new Error('Not implemented') })
