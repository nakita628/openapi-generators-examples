import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  SetExtensionConfigurationSegmentBodySchema,
  SetExtensionRequiredConfigurationBodySchema,
  SendExtensionPubSubMessageBodySchema,
  SendExtensionChatMessageBodySchema,
} from '../components'

export const extensionsHandler = new Hono()
  .get(
    '/extensions/transactions',
    sValidator(
      'query',
      type({
        extension_id: 'string',
        'id?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/configurations',
    sValidator(
      'query',
      type({
        'broadcaster_id?': 'string',
        extension_id: 'string',
        segment: "'broadcaster' | 'developer' | 'global'",
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extensions/configurations',
    sValidator('json', SetExtensionConfigurationSegmentBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extensions/required_configuration',
    sValidator('query', type({ broadcaster_id: 'string' })),
    sValidator('json', SetExtensionRequiredConfigurationBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/extensions/pubsub', sValidator('json', SendExtensionPubSubMessageBodySchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/extensions/live',
    sValidator(
      'query',
      type({
        extension_id: 'string',
        'first?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'after?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/extensions/jwt/secrets', (c) => { throw new Error('Not implemented') })
  .post(
    '/extensions/jwt/secrets',
    sValidator(
      'query',
      type({
        extension_id: 'string',
        'delay?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extensions/chat',
    sValidator('query', type({ broadcaster_id: 'string' })),
    sValidator('json', SendExtensionChatMessageBodySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions',
    sValidator('query', type({ extension_id: 'string', 'extension_version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extensions/released',
    sValidator('query', type({ extension_id: 'string', 'extension_version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
