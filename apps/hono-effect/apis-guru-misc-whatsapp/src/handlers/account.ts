import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  RegisterAccountRequestBodySchema,
  RequestCodeRequestBodySchema,
  SetShardsRequestBodySchema,
} from '../components'

export const accountHandler = new Hono()
  .post(
    '/account',
    sValidator('json', Schema.toStandardSchemaV1(RequestCodeRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/shards',
    sValidator('json', Schema.toStandardSchemaV1(SetShardsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/verify',
    sValidator('json', Schema.toStandardSchemaV1(RegisterAccountRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
