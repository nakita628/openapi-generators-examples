import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const templatesInfoHandler = new Hono().post(
  '/templates.info',
  sValidator(
    'json',
    type({
      id: type('string').describe(
        'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
