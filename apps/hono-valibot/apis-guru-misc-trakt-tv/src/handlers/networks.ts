import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const networksHandler = new Hono().get(
  '/networks',
  sValidator(
    'header',
    v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
