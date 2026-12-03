import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { NotificationSubscriberSchema } from '../components'

export const businessServicesHandler = new Hono()
  .get(
    '/business_services',
    sValidator(
      'query',
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'total?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_services',
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        'business_service?': type({
          'name?': type('string').describe('The name of the Business Service.'),
          'description?': type('string').describe('The description of the Business Service.'),
          'point_of_contact?': type('string').describe('The owner of the Business Service.'),
          'team?': type({ 'id?': type('string').describe('The Team ID') }).describe(
            'Reference to the team that owns the Business Service.',
          ),
        }).describe('The Business Service to be created'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/business_services/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    sValidator(
      'json',
      type({
        'business_service?': type({
          'name?': type('string').describe('The name of the Business Service.'),
          'description?': type('string').describe('The description of the Business Service.'),
          'point_of_contact?': type('string').describe('The owner of the Business Service.'),
          'team?': type({ 'id?': type('string').describe('The team ID') }).describe(
            'Reference to the team that owns the Business Service.',
          ),
        }).describe('The Business Service to be created'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/business_services/:id',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string', 'content-type': "'application/json'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_services/:id/account_subscription',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/business_services/:id/account_subscription',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/:id/subscribers',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_services/:id/subscribers',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator(
      'json',
      type({
        subscribers: type(type(NotificationSubscriberSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/:id/supporting_services/impacts',
    sValidator('param', type({ id: 'string' })),
    sValidator(
      'query',
      type({
        'additional_fields[]?': "'services.highest_impacting_priority' | 'total_impacted_count'",
        'ids[]?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_services/:id/unsubscribe',
    sValidator('param', type({ id: 'string' })),
    sValidator('header', type({ accept: 'string' })),
    sValidator(
      'json',
      type({
        subscribers: type(type(NotificationSubscriberSchema).array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/impactors',
    sValidator('query', type({ 'ids[]?': 'string' })),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/impacts',
    sValidator(
      'query',
      type({
        'additional_fields[]?': "'services.highest_impacting_priority' | 'total_impacted_count'",
        'ids[]?': 'string',
      }),
    ),
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/priority_thresholds',
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/business_services/priority_thresholds',
    sValidator('header', type({ accept: 'string' })),
    sValidator(
      'json',
      type({
        global_threshold: type({
          id: type('string').narrow(
            (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
          ),
          order: 'number',
        }),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/business_services/priority_thresholds',
    sValidator('header', type({ accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
