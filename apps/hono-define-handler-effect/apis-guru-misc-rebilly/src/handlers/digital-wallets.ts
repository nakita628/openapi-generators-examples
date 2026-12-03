import { Hono } from 'hono'
import { postDigitalWalletsValidationHandler } from '../routes'

export const digitalWalletsHandler = new Hono().post(
  '/digital-wallets/validation',
  postDigitalWalletsValidationHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
