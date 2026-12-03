import { Hono } from 'hono'
import {
  postIdealProfileAuthLinkHandler,
  postIdealProfileAuthenticateHandler,
  postIdealProfileRegisterHandler,
} from '../routes'

export const idealHandler = new Hono()
  .post(
    '/ideal/profile/auth-link',
    postIdealProfileAuthLinkHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ideal/profile/authenticate',
    postIdealProfileAuthenticateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/ideal/profile/register',
    postIdealProfileRegisterHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
