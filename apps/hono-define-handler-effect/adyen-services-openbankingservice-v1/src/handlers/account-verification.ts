import { Hono } from 'hono'
import {
  getAccountVerificationReportsCodeHandler,
  postAccountVerificationRoutesHandler,
} from '../routes'

export const accountVerificationHandler = new Hono()
  .get(
    '/accountVerification/reports/:code',
    getAccountVerificationReportsCodeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accountVerification/routes',
    postAccountVerificationRoutesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
