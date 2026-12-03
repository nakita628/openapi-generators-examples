import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const certificationsHandler = new Hono().get(
  '/certifications/:type',
  sValidator('param', v.object({ type: v.picklist(['movies', 'shows']) })),
  sValidator(
    'header',
    v.partial(v.object({ 'trakt-api-version': v.string(), 'trakt-api-key': v.string() })),
  ),
  (c) => { throw new Error('Not implemented') },
)
