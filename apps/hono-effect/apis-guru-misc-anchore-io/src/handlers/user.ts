import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { AccessCredentialSchema } from '../components'

export const userHandler = new Hono()
  .get('/user', (c) => { throw new Error('Not implemented') })
  .get('/user/credentials', (c) => { throw new Error('Not implemented') })
  .post(
    '/user/credentials',
    sValidator('json', Schema.toStandardSchemaV1(AccessCredentialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
