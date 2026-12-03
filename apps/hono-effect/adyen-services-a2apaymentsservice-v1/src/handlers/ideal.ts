import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  IdealAuthLinkRequestSchema,
  IdealAuthenticateRequestSchema,
  ProfileRegistrationRequestSchema,
} from '../components'

export const idealHandler = new Hono()
  .post(
    '/ideal/profile/auth-link',
    sValidator('json', Schema.toStandardSchemaV1(IdealAuthLinkRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ideal/profile/authenticate',
    sValidator('json', Schema.toStandardSchemaV1(IdealAuthenticateRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ideal/profile/register',
    sValidator('json', Schema.toStandardSchemaV1(ProfileRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
