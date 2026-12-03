import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        status_page_type: z.enum(['public', 'private', 'audience_specific']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/impacts',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        post_type: z.enum(['incident', 'maintenance']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/impacts/:impact_id',
    sValidator('param', z.object({ id: z.string(), impact_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/services',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/services/:service_id',
    sValidator('param', z.object({ id: z.string(), service_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/severities',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        post_type: z.enum(['incident', 'maintenance']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/severities/:severity_id',
    sValidator('param', z.object({ id: z.string(), severity_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/statuses',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        post_type: z.enum(['incident', 'maintenance']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/statuses/:status_id',
    sValidator('param', z.object({ id: z.string(), status_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        post_type: z.enum(['incident', 'maintenance']).exactOptional(),
        reviewed_status: z.enum(['approved', 'not_reviewed']).exactOptional(),
        'status[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_pages/:id/posts',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator('json', z.object({ post: StatusPagePostPostRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id',
    sValidator('param', z.object({ id: z.string(), post_id: z.string() })),
    sValidator(
      'query',
      z.object({
        'include[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.literal('status_page_post_update')),
          )
          .exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/status_pages/:id/posts/:post_id',
    sValidator('param', z.object({ id: z.string(), post_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator('json', z.object({ post: StatusPagePostPutRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/posts/:post_id',
    sValidator('param', z.object({ id: z.string(), post_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id/post_updates',
    sValidator('param', z.object({ id: z.string(), post_id: z.string() })),
    sValidator(
      'query',
      z.object({
        reviewed_status: z.enum(['approved', 'not_reviewed']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_pages/:id/posts/:post_id/post_updates',
    sValidator('param', z.object({ id: z.string(), post_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator('json', z.object({ post_update: StatusPagePostUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    sValidator(
      'param',
      z.object({ id: z.string(), post_id: z.string(), post_update_id: z.string() }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    sValidator(
      'param',
      z.object({ id: z.string(), post_id: z.string(), post_update_id: z.string() }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator('json', z.object({ post_update: StatusPagePostUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    sValidator(
      'param',
      z.object({ id: z.string(), post_id: z.string(), post_update_id: z.string() }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id/postmortem',
    sValidator('param', z.object({ id: z.string(), post_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/status_pages/:id/posts/:post_id/postmortem',
    sValidator('param', z.object({ id: z.string(), post_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator('json', z.object({ postmortem: StatusPagePostmortemRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/posts/:post_id/postmortem',
    sValidator('param', z.object({ id: z.string(), post_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/subscriptions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        status: z.enum(['active', 'pending', 'suspended']).exactOptional(),
        channel: z.enum(['webhook', 'email', 'slack']).exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
        total: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_pages/:id/subscriptions',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'json',
      z.object({
        subscription: z
          .object({
            channel: z
              .enum(['webhook', 'email'])
              .meta({ description: 'The channel of the Subscription.' }),
            contact: z
              .string()
              .meta({ description: "The subscriber's contact - email address or webhook URL." }),
            status_page: z
              .object({
                id: z.string().meta({ description: 'The id of the status page.' }),
                type: z
                  .string()
                  .meta({ description: 'A string that determines the schema of the object.' }),
              })
              .meta({ description: 'Status Page' }),
            subscribable_object: z
              .object({
                id: z
                  .string()
                  .meta({
                    description: 'The ID of the subscribed entity for a given subscription.',
                  })
                  .exactOptional(),
                type: z
                  .enum(['status_page', 'status_page_service', 'status_page_post'])
                  .meta({
                    description: 'The type of the subscribed entity for a given subscription.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'The subscribed entity for a given subscription.' }),
            type: z
              .string()
              .meta({ description: 'A string that determines the schema of the object.' }),
          })
          .meta({ description: 'Request schema for creating a StatusPageSubscription.' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/subscriptions/:subscription_id',
    sValidator('param', z.object({ id: z.string(), subscription_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/subscriptions/:subscription_id',
    sValidator('param', z.object({ id: z.string(), subscription_id: z.string() })),
    sValidator(
      'header',
      z.object({ accept: z.string().default('application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
