import { Hono } from 'hono'
import { getLivenessHandler } from '../routes'

export const livenessHandler = new Hono().get(
  '/liveness',
  getLivenessHandler(async (c) => { throw new Error('Not implemented') }),
)
