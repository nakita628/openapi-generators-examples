import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const queryHandler = new Hono()
  .get(
    '/query/jobs',
    sValidator(
      'query',
      type({
        'queryStatus?': "'accepted' | 'in_progress' | 'completed' | 'failed' | 'cancelled'",
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer <= 100'),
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
    '/query/jobs',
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
    '/query/jobs/:job-id',
    sValidator(
      'param',
      type({
        'job-id': type('string.uuid').narrow(
          (data, ctx) => [...data].length === 36 || ctx.mustBe('exactly 36 characters'),
        ),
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
  .delete(
    '/query/jobs/:job-id',
    sValidator(
      'param',
      type({
        'job-id': type('string.uuid').narrow(
          (data, ctx) => [...data].length === 64 || ctx.mustBe('exactly 64 characters'),
        ),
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
