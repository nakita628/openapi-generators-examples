import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const shortenLinkHandler = new Hono().post(
  '/ShortenLink',
  sValidator('json', type({ source: type('string').describe('String variable or text value') })),
  (c) => { throw new Error('Not implemented') },
)
