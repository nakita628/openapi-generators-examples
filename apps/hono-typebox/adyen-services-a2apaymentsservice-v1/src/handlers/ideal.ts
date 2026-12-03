import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  IdealAuthLinkRequestSchema,
  IdealAuthenticateRequestSchema,
  ProfileRegistrationRequestSchema,
} from '../components'

export const idealHandler = new Hono()
  .post('/ideal/profile/auth-link', tbValidator('json', IdealAuthLinkRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/ideal/profile/authenticate',
    tbValidator('json', IdealAuthenticateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ideal/profile/register', tbValidator('json', ProfileRegistrationRequestSchema), (c) => { throw new Error('Not implemented') })
