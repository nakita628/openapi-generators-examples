import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const customFilesHandler = new Hono().post(
  '/custom_files',
  sValidator(
    'json',
    type({
      cache_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
