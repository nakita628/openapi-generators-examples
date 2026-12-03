import { Hono } from 'hono'
import { getSocialplatformsHandler } from '../routes'

export const socialplatformsHandler = new Hono().get(
  '/socialplatforms',
  getSocialplatformsHandler(async (c) => { throw new Error('Not implemented') }),
)
