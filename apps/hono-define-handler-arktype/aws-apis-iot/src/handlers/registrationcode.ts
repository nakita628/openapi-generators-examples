import { Hono } from 'hono'
import { getRegistrationcodeHandler, deleteRegistrationcodeHandler } from '../routes'

export const registrationcodeHandler = new Hono()
  .get(
    '/registrationcode',
    getRegistrationcodeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/registrationcode',
    deleteRegistrationcodeHandler(async (c, { header }) => { throw new Error('Not implemented') }),
  )
