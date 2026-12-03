import { Hono } from 'hono'
import {
  getPasswordForgottenHandler,
  postPasswordForgottenHandler,
  getPasswordForgottenKeyHandler,
  postPasswordForgottenKeyHandler,
} from '../routes'

export const passwordForgottenHandler = new Hono()
  .get(
    '/password_forgotten',
    getPasswordForgottenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/password_forgotten',
    postPasswordForgottenHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/password_forgotten/:key',
    getPasswordForgottenKeyHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/password_forgotten/:key',
    postPasswordForgottenKeyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
