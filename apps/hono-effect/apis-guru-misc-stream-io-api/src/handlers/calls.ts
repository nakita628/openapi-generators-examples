import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { GetCallTokenRequestSchema } from '../components'

export const callsHandler = new Hono()
  .post(
    '/calls/',
    sValidator('json', Schema.toStandardSchemaV1(GetCallTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/calls/:call_id',
    sValidator('json', Schema.toStandardSchemaV1(GetCallTokenRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
