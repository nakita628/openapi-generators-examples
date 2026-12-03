import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import {
  CompleteUserRegistrationRequestSchema,
  PasswordResetRequestSchema,
  PasswordResetVerificationRequestSchema,
  RegistrationVerificationTokenPresentationSchema,
  UserRegistrationRequestSchema,
} from '../components'

export const accountHandler = new Hono()
  .put(
    '/account/password',
    sValidator('json', Schema.toStandardSchemaV1(PasswordResetVerificationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/password',
    sValidator('json', Schema.toStandardSchemaV1(PasswordResetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/account/registration',
    sValidator('json', Schema.toStandardSchemaV1(CompleteUserRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/registration',
    sValidator('json', Schema.toStandardSchemaV1(UserRegistrationRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account/verification',
    sValidator('json', Schema.toStandardSchemaV1(RegistrationVerificationTokenPresentationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
