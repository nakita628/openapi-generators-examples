import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CampaignRequestSchema,
  ContactRequestSchema,
  SendMessagesRequestSchema,
  TemplateRequestSchema,
} from '../components'

export const v1Handler = new Hono()
  .get(
    '/v1/accounts/:accountId/campaigns',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/campaigns',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', CampaignRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    sValidator('param', type({ accountId: 'string', campaignId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    sValidator('param', type({ accountId: 'string', campaignId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/campaigns/:campaignId',
    sValidator('param', type({ accountId: 'string', campaignId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/contacts',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'firstName?': 'string',
        'lastName?': 'string',
        'mobile?': 'string',
        'email?': 'string',
        'tags?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/contacts',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('query', type({ 'mergeStrategy?': "'append' | 'core' | 'remove'" })),
    sValidator('json', ContactRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/contacts/:contactId',
    sValidator('param', type({ accountId: 'string', contactId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/contacts/:contactId',
    sValidator('param', type({ accountId: 'string', contactId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/contacts/:contactId',
    sValidator('param', type({ accountId: 'string', contactId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/conversations',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/conversations/:conversationId',
    sValidator('param', type({ accountId: 'string', conversationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/conversations/:conversationId/close',
    sValidator('param', type({ accountId: 'string', conversationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/messages',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'contactId?': 'string',
        'conversationId?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/messages',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', SendMessagesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/messages/:messageId',
    sValidator('param', type({ accountId: 'string', messageId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/templates',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'query',
      type({
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'name?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/templates',
    sValidator('param', type({ accountId: 'string' })),
    sValidator('json', TemplateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/templates/:templateId',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/v1/accounts/:accountId/templates/:templateId',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/templates/:templateId',
    sValidator('param', type({ accountId: 'string', templateId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v1/accounts/:accountId/webhooks',
    sValidator('param', type({ accountId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/accounts/:accountId/webhooks',
    sValidator('param', type({ accountId: 'string' })),
    sValidator(
      'json',
      type({
        'eventTypes?': type(
          "'contact-created' | 'contact-updated' | 'contact-removed' | 'message-received' | 'message-sent' | 'message-status' | 'conversation-started' | 'contact-opt-out' | 'contact-opt-in' | 'list-opt-out' | 'list-opt-in'",
        ).array(),
        'url?': 'string.url',
        callbackUrl: 'unknown',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v1/accounts/:accountId/webhooks/:url',
    sValidator('param', type({ accountId: 'string', url: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/v1/tools/sharefile', sValidator('form', type({ 'media?': 'File' })), (c) => { throw new Error('Not implemented') })
