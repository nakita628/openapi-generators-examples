import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { UserAuthRequestBodySchema, UserAuthLoginOptionsRequestBodySchema } from '../components'

export const userauthHandler = new Hono()
  .post(
    '/userauth',
    sValidator('json', Schema.toStandardSchemaV1(UserAuthRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/userauth/login_options',
    sValidator('json', Schema.toStandardSchemaV1(UserAuthLoginOptionsRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
