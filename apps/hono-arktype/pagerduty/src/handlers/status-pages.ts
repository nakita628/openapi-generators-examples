import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  StatusPagePostPostRequestSchema,
  StatusPagePostPutRequestSchema,
  StatusPagePostUpdateRequestSchema,
  StatusPagePostmortemRequestSchema,
} from '../components'

export const statusPagesHandler = new Hono()
  .get(
    '/status_pages',
    sValidator(
      'query',
      type({
        'status_page_type?': "'public' | 'private' | 'audience_specific'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/impacts',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'post_type?': "'incident' | 'maintenance'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/impacts/:impact_id',
    sValidator('param', type({ id: 'string', impact_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/services',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/services/:service_id',
    sValidator('param', type({ id: 'string', service_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/severities',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'post_type?': "'incident' | 'maintenance'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/severities/:severity_id',
    sValidator('param', type({ id: 'string', severity_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/statuses',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'post_type?': "'incident' | 'maintenance'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/statuses/:status_id',
    sValidator('param', type({ id: 'string', status_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'post_type?': "'incident' | 'maintenance'",
        'reviewed_status?': "'approved' | 'not_reviewed'",
        'status[]?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type('string[]').narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        ),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_pages/:id/posts',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', type({ post: StatusPagePostPostRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id',
    sValidator('param', type({ id: 'string', post_id: 'string' })),
    sValidator(
      'query',
      type({
        'include[]?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to("'status_page_post_update'[]"),
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/status_pages/:id/posts/:post_id',
    sValidator('param', type({ id: 'string', post_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', type({ post: StatusPagePostPutRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/posts/:post_id',
    sValidator('param', type({ id: 'string', post_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id/post_updates',
    sValidator('param', type({ id: 'string', post_id: 'string' })),
    sValidator(
      'query',
      type({
        'reviewed_status?': "'approved' | 'not_reviewed'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_pages/:id/posts/:post_id/post_updates',
    sValidator('param', type({ id: 'string', post_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', type({ post_update: StatusPagePostUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    sValidator('param', type({ id: 'string', post_id: 'string', post_update_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    sValidator('param', type({ id: 'string', post_id: 'string', post_update_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', type({ post_update: StatusPagePostUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    sValidator('param', type({ id: 'string', post_id: 'string', post_update_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id/postmortem',
    sValidator('param', type({ id: 'string', post_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/status_pages/:id/posts/:post_id/postmortem',
    sValidator('param', type({ id: 'string', post_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator('json', type({ postmortem: StatusPagePostmortemRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/posts/:post_id/postmortem',
    sValidator('param', type({ id: 'string', post_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/subscriptions',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'status?': "'active' | 'pending' | 'suspended'",
        'channel?': "'webhook' | 'email' | 'slack'",
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 100'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_pages/:id/subscriptions',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator(
      'json',
      type({
        subscription: type({
          channel: type("'webhook' | 'email'").describe('The channel of the Subscription.'),
          contact: type('string').describe(
            "The subscriber's contact - email address or webhook URL.",
          ),
          status_page: type({
            id: type('string').describe('The id of the status page.'),
            type: type('string').describe('A string that determines the schema of the object.'),
          }).describe('Status Page'),
          subscribable_object: type({
            'id?': type('string').describe(
              'The ID of the subscribed entity for a given subscription.',
            ),
            'type?': type("'status_page' | 'status_page_service' | 'status_page_post'").describe(
              'The type of the subscribed entity for a given subscription.',
            ),
          }).describe('The subscribed entity for a given subscription.'),
          type: type('string').describe('A string that determines the schema of the object.'),
        }).describe('Request schema for creating a StatusPageSubscription.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/subscriptions/:subscription_id',
    sValidator('param', type({ id: 'string', subscription_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/subscriptions/:subscription_id',
    sValidator('param', type({ id: 'string', subscription_id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
