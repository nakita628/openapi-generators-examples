import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserCredentialSchema } from '../components'

export const authHandler = new Hono()
  .post(
    '/auth/token',
    sValidator('json', Schema.toStandardSchemaV1(UserCredentialSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/auth/token', (c) => { throw new Error('Not implemented') })
