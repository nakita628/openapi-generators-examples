import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const notificationsHandler = new Hono()
  .get(
    '/notifications/email-templates',
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'eventTypeName?': 'string',
        'name?': 'string',
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'zuora-entity-ids?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/email-templates',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'zuora-entity-ids?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/email-templates/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'zuora-entity-ids?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/email-templates/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'zuora-entity-ids?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/email-templates/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'zuora-entity-ids?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/history',
    sValidator('query', type({ accountId: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'zuora-entity-ids?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/history/tasks/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'zuora-entity-ids?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/notification-definitions',
    sValidator(
      'query',
      type({
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
          ),
        'profileId?': 'string.uuid',
        'eventTypeName?': 'string',
        'emailTemplateId?': 'string.uuid',
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'zuora-entity-ids?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/notifications/notification-definitions',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'zuora-entity-ids?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/notifications/notification-definitions/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'zuora-entity-ids?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/notifications/notification-definitions/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'zuora-entity-ids?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/notifications/notification-definitions/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
        'zuora-entity-ids?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
