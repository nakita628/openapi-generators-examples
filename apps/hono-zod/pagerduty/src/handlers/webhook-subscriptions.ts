import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  WebhookSubscriptionSchema,
  WebhookSubscriptionUpdateSchema,
  CreateOAuthClientRequestSchema,
  UpdateOAuthClientRequestSchema,
} from '../components'

export const webhookSubscriptionsHandler = new Hono()
  .get(
    '/webhook_subscriptions',
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
        filter_type: z.enum(['account', 'service', 'team']).exactOptional(),
        filter_id: z.string().exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_subscriptions',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', z.object({ webhook_subscription: WebhookSubscriptionSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook_subscriptions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhook_subscriptions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', WebhookSubscriptionUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook_subscriptions/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_subscriptions/:id/enable',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_subscriptions/:id/ping',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook_subscriptions/oauth_clients',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook_subscriptions/oauth_clients',
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', CreateOAuthClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/webhook_subscriptions/oauth_clients/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/webhook_subscriptions/oauth_clients/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    sValidator('json', UpdateOAuthClientRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook_subscriptions/oauth_clients/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({
        accept: z.string().default('application/vnd.pagerduty+json;version=2'),
        'content-type': z.literal('application/json').default('application/json'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
