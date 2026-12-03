import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  CompleteUserRegistrationRequestSchema,
  PasswordResetRequestSchema,
  PasswordResetVerificationRequestSchema,
  RegistrationVerificationTokenPresentationSchema,
  UserRegistrationRequestSchema,
} from '../components'

export const accountHandler = new Hono()
  .put('/account/password', sValidator('json', PasswordResetVerificationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/account/password', sValidator('json', PasswordResetRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/account/registration',
    sValidator('json', CompleteUserRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/registration', sValidator('json', UserRegistrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/account/verification',
    sValidator('json', RegistrationVerificationTokenPresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
