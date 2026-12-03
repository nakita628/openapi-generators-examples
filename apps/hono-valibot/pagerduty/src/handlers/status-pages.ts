import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        status_page_type: v.optional(v.picklist(['public', 'private', 'audience_specific'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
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
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/impacts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        post_type: v.optional(v.picklist(['incident', 'maintenance'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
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
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/impacts/:impact_id',
    sValidator('param', v.object({ id: v.string(), impact_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/services',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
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
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/services/:service_id',
    sValidator('param', v.object({ id: v.string(), service_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/severities',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        post_type: v.optional(v.picklist(['incident', 'maintenance'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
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
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/severities/:severity_id',
    sValidator('param', v.object({ id: v.string(), severity_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/statuses',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        post_type: v.optional(v.picklist(['incident', 'maintenance'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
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
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/statuses/:status_id',
    sValidator('param', v.object({ id: v.string(), status_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        post_type: v.optional(v.picklist(['incident', 'maintenance'])),
        reviewed_status: v.optional(v.picklist(['approved', 'not_reviewed'])),
        'status[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
            v.check((input) => new Set(input).size === input.length),
          ),
        ),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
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
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_pages/:id/posts',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator('json', v.object({ post: StatusPagePostPostRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id',
    sValidator('param', v.object({ id: v.string(), post_id: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          'include[]': v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.literal('status_page_post_update')),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/status_pages/:id/posts/:post_id',
    sValidator('param', v.object({ id: v.string(), post_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator('json', v.object({ post: StatusPagePostPutRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/posts/:post_id',
    sValidator('param', v.object({ id: v.string(), post_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id/post_updates',
    sValidator('param', v.object({ id: v.string(), post_id: v.string() })),
    sValidator(
      'query',
      v.object({
        reviewed_status: v.optional(v.picklist(['approved', 'not_reviewed'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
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
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_pages/:id/posts/:post_id/post_updates',
    sValidator('param', v.object({ id: v.string(), post_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator('json', v.object({ post_update: StatusPagePostUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    sValidator(
      'param',
      v.object({ id: v.string(), post_id: v.string(), post_update_id: v.string() }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    sValidator(
      'param',
      v.object({ id: v.string(), post_id: v.string(), post_update_id: v.string() }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator('json', v.object({ post_update: StatusPagePostUpdateRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    sValidator(
      'param',
      v.object({ id: v.string(), post_id: v.string(), post_update_id: v.string() }),
    ),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/posts/:post_id/postmortem',
    sValidator('param', v.object({ id: v.string(), post_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/status_pages/:id/posts/:post_id/postmortem',
    sValidator('param', v.object({ id: v.string(), post_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator('json', v.object({ postmortem: StatusPagePostmortemRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/posts/:post_id/postmortem',
    sValidator('param', v.object({ id: v.string(), post_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/subscriptions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'query',
      v.object({
        status: v.optional(v.picklist(['active', 'pending', 'suspended'])),
        channel: v.optional(v.picklist(['webhook', 'email', 'slack'])),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
              v.maxValue(100),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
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
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/status_pages/:id/subscriptions',
    sValidator('param', v.object({ id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    sValidator(
      'json',
      v.object({
        subscription: v.pipe(
          v.object({
            channel: v.pipe(
              v.picklist(['webhook', 'email']),
              v.description('The channel of the Subscription.'),
            ),
            contact: v.pipe(
              v.string(),
              v.description("The subscriber's contact - email address or webhook URL."),
            ),
            status_page: v.pipe(
              v.object({
                id: v.pipe(v.string(), v.description('The id of the status page.')),
                type: v.pipe(
                  v.string(),
                  v.description('A string that determines the schema of the object.'),
                ),
              }),
              v.description('Status Page'),
            ),
            subscribable_object: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(
                    v.string(),
                    v.description('The ID of the subscribed entity for a given subscription.'),
                  ),
                  type: v.pipe(
                    v.picklist(['status_page', 'status_page_service', 'status_page_post']),
                    v.description('The type of the subscribed entity for a given subscription.'),
                  ),
                }),
              ),
              v.description('The subscribed entity for a given subscription.'),
            ),
            type: v.pipe(
              v.string(),
              v.description('A string that determines the schema of the object.'),
            ),
          }),
          v.description('Request schema for creating a StatusPageSubscription.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/status_pages/:id/subscriptions/:subscription_id',
    sValidator('param', v.object({ id: v.string(), subscription_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/status_pages/:id/subscriptions/:subscription_id',
    sValidator('param', v.object({ id: v.string(), subscription_id: v.string() })),
    sValidator(
      'header',
      v.object({ accept: v.optional(v.string(), 'application/vnd.pagerduty+json;version=2') }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
