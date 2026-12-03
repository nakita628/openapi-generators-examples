import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const networksHandler = new Hono().get(
  '/networks',
  sValidator('header', type({ 'trakt-api-version?': 'string', 'trakt-api-key?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
