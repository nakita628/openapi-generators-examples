import { Hono } from 'hono'
import { postPortabilityChecksHandler } from '../routes'

export const portabilityChecksHandler = new Hono().post(
  '/portability_checks',
  postPortabilityChecksHandler(async (c, { json }) => { throw new Error('Not implemented') }),
)
