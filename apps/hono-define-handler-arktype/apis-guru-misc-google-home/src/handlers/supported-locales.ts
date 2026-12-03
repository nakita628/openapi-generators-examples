import { Hono } from 'hono'
import { getSupportedLocalesHandler } from '../routes'

export const supportedLocalesHandler = new Hono().get(
  '/supported_locales',
  getSupportedLocalesHandler(async (c) => { throw new Error('Not implemented') }),
)
