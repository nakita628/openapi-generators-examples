import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  CompleteUserRegistrationRequestSchema,
  PasswordResetRequestSchema,
  PasswordResetVerificationRequestSchema,
  RegistrationVerificationTokenPresentationSchema,
  UserRegistrationRequestSchema,
} from '../components'

export const accountHandler = new Hono()
  .put('/account/password', tbValidator('json', PasswordResetVerificationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/account/password', tbValidator('json', PasswordResetRequestSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/account/registration',
    tbValidator('json', CompleteUserRegistrationRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/account/registration', tbValidator('json', UserRegistrationRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/account/verification',
    tbValidator('json', RegistrationVerificationTokenPresentationSchema),
    (c) => { throw new Error('Not implemented') },
  )
