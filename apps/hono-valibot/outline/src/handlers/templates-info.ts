import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const templatesInfoHandler = new Hono().post(
  '/templates.info',
  sValidator(
    'json',
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'Unique identifier for the template. Either the UUID or the urlId is acceptable.',
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
