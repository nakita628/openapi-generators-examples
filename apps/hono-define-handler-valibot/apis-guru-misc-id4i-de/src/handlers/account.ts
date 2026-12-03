import { Hono } from 'hono'
import {
  putAccountPasswordHandler,
  postAccountPasswordHandler,
  putAccountRegistrationHandler,
  postAccountRegistrationHandler,
  postAccountVerificationHandler,
} from '../routes'

export const accountHandler = new Hono()
  .put(
    '/account/password',
    putAccountPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/password',
    postAccountPasswordHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/account/registration',
    putAccountRegistrationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/registration',
    postAccountRegistrationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/account/verification',
    postAccountVerificationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
