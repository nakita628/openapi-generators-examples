import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SubscriptionSchema, SubscriptionsListResponseSchema } from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    describeRoute({
      description: 'Retrieves a list of subscriptions for the authenticated user and service.',
      operationId: 'mirror.subscriptions.list',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(SubscriptionsListResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['subscriptions'],
    }),
    validator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions',
    describeRoute({
      description: 'Creates a new subscription.',
      operationId: 'mirror.subscriptions.insert',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(SubscriptionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['subscriptions'],
    }),
    validator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
    validator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:id',
    describeRoute({
      description: 'Updates an existing subscription in place.',
      operationId: 'mirror.subscriptions.update',
      responses: {
        '200': {
          content: { '*/*': { schema: resolver(SubscriptionSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['subscriptions'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
    validator('json', SubscriptionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/subscriptions/:id',
    describeRoute({
      description: 'Deletes a subscription.',
      operationId: 'mirror.subscriptions.delete',
      responses: { '200': { description: 'Successful response' } },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
          Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
        },
      ],
      tags: ['subscriptions'],
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        alt: v.optional(v.literal('json'), 'json'),
        fields: v.optional(v.string()),
        key: v.optional(v.string()),
        oauth_token: v.optional(v.string()),
        prettyPrint: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
        quotaUser: v.optional(v.string()),
        userIp: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
