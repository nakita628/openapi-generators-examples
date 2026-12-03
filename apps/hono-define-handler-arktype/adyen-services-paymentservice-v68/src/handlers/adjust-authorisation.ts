import { Hono } from 'hono'
import { postAdjustAuthorisationHandler } from '../routes'

export const adjustAuthorisationHandler = new Hono().post(
  '/adjustAuthorisation',
  postAdjustAuthorisationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
