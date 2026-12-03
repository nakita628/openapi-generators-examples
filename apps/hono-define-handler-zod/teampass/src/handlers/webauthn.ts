import { Hono } from 'hono'
import {
  postWebauthnCreateHandler,
  getWebauthnListHandler,
  postWebauthnAssertHandler,
  deleteWebauthnDeleteHandler,
} from '../routes'

export const webauthnHandler = new Hono()
  .post(
    '/webauthn/create',
    postWebauthnCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/webauthn/list',
    getWebauthnListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/webauthn/assert',
    postWebauthnAssertHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/webauthn/delete',
    deleteWebauthnDeleteHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
