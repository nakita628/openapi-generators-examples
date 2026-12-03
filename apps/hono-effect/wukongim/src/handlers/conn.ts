import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ConnectionRequestSchema } from '../components'

export const connHandler = new Hono()
  .post(
    '/conn/remove',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/conn/kick',
    sValidator('json', Schema.toStandardSchemaV1(ConnectionRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
