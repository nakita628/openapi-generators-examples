import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateMessageRequestSchema, IntercomVersionSchema } from '../components'

export const messagesHandler = new Hono()
  .post(
    '/messages',
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    sValidator('json', CreateMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/whatsapp/status',
    sValidator('query', type({ message_id: 'string' })),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messages/status',
    sValidator(
      'query',
      type({
        ruleset_id: 'string',
        'per_page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
        'starting_after?': 'string',
      }),
    ),
    sValidator('header', type({ 'intercom-version?': IntercomVersionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
