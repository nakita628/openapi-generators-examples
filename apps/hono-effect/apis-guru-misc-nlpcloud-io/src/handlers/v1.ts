import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserRequestInSchema } from '../components'

export const v1Handler = new Hono()
  .get('/v1/en_core_web_sm/', (c) => { throw new Error('Not implemented') })
  .post(
    '/v1/en_core_web_sm/dependencies',
    sValidator('json', Schema.toStandardSchemaV1(UserRequestInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/en_core_web_sm/entities',
    sValidator('json', Schema.toStandardSchemaV1(UserRequestInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/en_core_web_sm/sentence-dependencies',
    sValidator('json', Schema.toStandardSchemaV1(UserRequestInSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/v1/en_core_web_sm/version', (c) => { throw new Error('Not implemented') })
