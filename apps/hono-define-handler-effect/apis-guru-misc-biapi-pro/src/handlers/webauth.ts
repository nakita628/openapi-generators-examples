import { Hono } from 'hono'
import { getWebauthHandler } from '../routes'

export const webauthHandler = new Hono().get(
  '/webauth',
  getWebauthHandler(async (c, { form }) => { throw new Error('Not implemented') }),
)
