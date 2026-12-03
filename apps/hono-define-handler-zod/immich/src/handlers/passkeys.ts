import { Hono } from 'hono'
import {
  getPasskeysHandler,
  postPasskeysAuthenticationFinishHandler,
  postPasskeysAuthenticationStartHandler,
  postPasskeysRegistrationFinishHandler,
  postPasskeysRegistrationStartHandler,
  getPasskeysIdHandler,
  deletePasskeysIdHandler,
  patchPasskeysIdHandler,
} from '../routes'

export const passkeysHandler = new Hono()
  .get(
    '/passkeys',
    getPasskeysHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/passkeys/authentication/finish',
    postPasskeysAuthenticationFinishHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/passkeys/authentication/start',
    postPasskeysAuthenticationStartHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/passkeys/registration/finish',
    postPasskeysRegistrationFinishHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/passkeys/registration/start',
    postPasskeysRegistrationStartHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/passkeys/:id',
    getPasskeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/passkeys/:id',
    deletePasskeysIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/passkeys/:id',
    patchPasskeysIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
