import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ResourceIdSchema, TagSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 1000'),
        'offset?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'filter?': 'string',
        'q?': 'string',
        'sort?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    sValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tag',
    sValidator('param', type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) })),
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag',
    sValidator('param', type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) })),
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tags/:tag',
    sValidator('param', type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) })),
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    sValidator('json', TagSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/:tag/customers',
    sValidator('param', type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) })),
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    sValidator(
      'json',
      type({
        customerIds: type('string[]')
          .and(type('1 <= unknown[] <= 1000'))
          .describe('The list of customer IDs.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag/customers',
    sValidator('param', type({ tag: type('string').and(/^[@~\-\.\w\s]+$/) })),
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    sValidator(
      'json',
      type({
        customerIds: type('string[]')
          .and(type('1 <= unknown[] <= 1000'))
          .describe('The list of customer IDs.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags/:tag/customers/:customerId',
    sValidator(
      'param',
      type({
        tag: type('string').and(/^[@~\-\.\w\s]+$/),
        customerId: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tag/customers/:customerId',
    sValidator(
      'param',
      type({
        tag: type('string').and(/^[@~\-\.\w\s]+$/),
        customerId: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    ),
    sValidator('header', type({ 'organization-id?': ResourceIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
