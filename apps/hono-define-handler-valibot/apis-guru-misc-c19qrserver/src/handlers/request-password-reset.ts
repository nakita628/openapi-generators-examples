import { Hono } from 'hono'
import { postRequestPasswordResetHandler } from '../routes'

export const requestPasswordResetHandler = new Hono().post(
  '/requestPasswordReset',
  postRequestPasswordResetHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
