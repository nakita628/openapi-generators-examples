import { Hono } from 'hono'
import { postRequestPasswordResetHandler } from '../routes'

export const requestPasswordResetHandler = new Hono().post(
  '/request-password-reset',
  postRequestPasswordResetHandler(async (c, { query, json }) => { throw new Error('Not implemented') }),
)
