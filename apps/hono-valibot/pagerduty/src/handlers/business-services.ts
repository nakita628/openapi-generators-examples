import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { NotificationSubscriberSchema } from '../components'

export const businessServicesHandler = new Hono()
  .get(
    '/business_services',
    sValidator(
      'query',
      v.object({
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        total: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_services',
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          business_service: v.pipe(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the Business Service.')),
                description: v.pipe(
                  v.string(),
                  v.description('The description of the Business Service.'),
                ),
                point_of_contact: v.pipe(
                  v.string(),
                  v.description('The owner of the Business Service.'),
                ),
                team: v.pipe(
                  v.partial(v.object({ id: v.pipe(v.string(), v.description('The Team ID')) })),
                  v.description('Reference to the team that owns the Business Service.'),
                ),
              }),
            ),
            v.description('The Business Service to be created'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/business_services/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          business_service: v.pipe(
            v.partial(
              v.object({
                name: v.pipe(v.string(), v.description('The name of the Business Service.')),
                description: v.pipe(
                  v.string(),
                  v.description('The description of the Business Service.'),
                ),
                point_of_contact: v.pipe(
                  v.string(),
                  v.description('The owner of the Business Service.'),
                ),
                team: v.pipe(
                  v.partial(v.object({ id: v.pipe(v.string(), v.description('The team ID')) })),
                  v.description('Reference to the team that owns the Business Service.'),
                ),
              }),
            ),
            v.description('The Business Service to be created'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/business_services/:id',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({
        accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2'),
        'content-type': v.optional(v.literal('application/json'), 'application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_services/:id/account_subscription',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/business_services/:id/account_subscription',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/:id/subscribers',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_services/:id/subscribers',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'json',
      v.object({
        subscribers: v.pipe(
          v.array(NotificationSubscriberSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/:id/supporting_services/impacts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'additional_fields[]': v.picklist([
            'services.highest_impacting_priority',
            'total_impacted_count',
          ]),
          'ids[]': v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/business_services/:id/unsubscribe',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'json',
      v.object({
        subscribers: v.pipe(
          v.array(NotificationSubscriberSchema),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/impactors',
    sValidator('query', v.partial(v.object({ 'ids[]': v.string() }))),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/impacts',
    sValidator(
      'query',
      v.partial(
        v.object({
          'additional_fields[]': v.picklist([
            'services.highest_impacting_priority',
            'total_impacted_count',
          ]),
          'ids[]': v.string(),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/business_services/priority_thresholds',
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/business_services/priority_thresholds',
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'json',
      v.pipe(
        v.object({
          global_threshold: v.object({
            id: v.pipe(v.string(), v.minCodePoints(1)),
            order: v.number(),
          }),
        }),
        v.description(''),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/business_services/priority_thresholds',
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
