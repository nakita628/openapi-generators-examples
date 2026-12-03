import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { WebhookTriggersSchema } from '../components'

export const webhooksHandler = new Hono()
  .get(
    '/webhooks',
    sValidator(
      'query',
      type({
        'include?': 'string',
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks',
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    sValidator(
      'json',
      type({
        endpointUrl: type('string.url').describe(
          'The endpoint is where the webhook request will be sent.',
        ),
        'resource?': type('string').describe(
          'Resource identifier for the top folder this webhook is associated with',
        ),
        'responseVersion?': type("'v1' | 'v2'").describe(
          'What version of webhook request should be sent to the endpoint URL when messages are sent',
        ),
        'triggers?': WebhookTriggersSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/regenerate-token/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhooks/resend/:activityId',
    sValidator('param', type({ activityId: 'string' })),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhooks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('query', type({ 'include?': 'string' })),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhooks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/webhooks/:id',
    sValidator(
      'param',
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    sValidator('header', type({ 'ev-api-key': 'string', 'ev-access-token': 'string' })),
    sValidator(
      'json',
      type({
        'endpointUrl?': type('string.url').describe(
          'New endpoint URL to use for the webhook configuration',
        ),
        'resource?': type('string').describe(
          'Resource identifier of the top folder watched by this webhook.',
        ),
        'responseVersion?': type("'v2' | 'v1'").describe(
          'Version of the webhooks message to send to the endpoint',
        ),
        'triggers?': WebhookTriggersSchema,
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
