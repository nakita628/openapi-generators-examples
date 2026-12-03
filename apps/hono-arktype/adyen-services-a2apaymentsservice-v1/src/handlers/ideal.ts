import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  IdealAuthLinkRequestSchema,
  IdealAuthenticateRequestSchema,
  ProfileRegistrationRequestSchema,
} from '../components'

export const idealHandler = new Hono()
  .post('/ideal/profile/auth-link', sValidator('json', IdealAuthLinkRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/ideal/profile/authenticate',
    sValidator('json', IdealAuthenticateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/ideal/profile/register', sValidator('json', ProfileRegistrationRequestSchema), (c) => { throw new Error('Not implemented') })
