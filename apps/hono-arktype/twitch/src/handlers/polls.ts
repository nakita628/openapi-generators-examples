import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreatePollBodySchema, EndPollBodySchema } from '../components'

export const pollsHandler = new Hono()
  .get(
    '/polls',
    sValidator(
      'query',
      type({
        broadcaster_id: 'string',
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'first?': 'string',
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/polls', sValidator('json', CreatePollBodySchema), (c) => { throw new Error('Not implemented') })
  .patch('/polls', sValidator('json', EndPollBodySchema), (c) => { throw new Error('Not implemented') })
