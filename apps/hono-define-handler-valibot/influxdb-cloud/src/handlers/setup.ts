import { Hono } from 'hono'
import { getSetupHandler, postSetupHandler, postSetupUserHandler } from '../routes'

export const setupHandler = new Hono()
  .get(
    '/setup',
    getSetupHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup',
    postSetupHandler(async (c, { header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/setup/user',
    postSetupUserHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
