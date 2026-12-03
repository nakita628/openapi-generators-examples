import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  RegisterAccountRequestBodySchema,
  RequestCodeRequestBodySchema,
  SetShardsRequestBodySchema,
} from '../components'

export const accountHandler = new Hono()
  .post('/account', tbValidator('json', RequestCodeRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/account/shards', tbValidator('json', SetShardsRequestBodySchema), (c) => { throw new Error('Not implemented') })
  .post('/account/verify', tbValidator('json', RegisterAccountRequestBodySchema), (c) => { throw new Error('Not implemented') })
