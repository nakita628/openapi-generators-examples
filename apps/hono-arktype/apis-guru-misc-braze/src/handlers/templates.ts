import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const templatesHandler = new Hono()
  .get(
    '/templates/email/info',
    sValidator('query', type({ 'email_template_id?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/templates/email/list',
    sValidator(
      'query',
      type({
        'modified_after?': 'string',
        'modified_before?': 'string',
        'limit?': 'string',
        'offset?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
