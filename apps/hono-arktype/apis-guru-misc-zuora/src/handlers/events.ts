import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const eventsHandler = new Hono()
  .get(
    '/events/event-triggers',
    sValidator(
      'query',
      type({
        'baseObject?': 'string',
        'eventTypeName?': 'string',
        'active?': 'string',
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-entity-ids?': 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/event-triggers',
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-entity-ids?': 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/events/event-triggers/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-entity-ids?': 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/events/event-triggers/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-entity-ids?': 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/events/event-triggers/:id',
    sValidator('param', type({ id: 'string.uuid' })),
    sValidator(
      'header',
      type({
        authorization: 'string',
        'zuora-entity-ids?': 'string',
        'zuora-track-id?': type('string').narrow(
          (data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
