import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { SubscriptionsSchema, _401Response } from '../components'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/mercure',
    describeRoute({
      externalDocs: {
        description: 'Subscription specification',
        url: 'https://mercure.rocks/spec#subscription',
      },
      responses: {
        '200': { content: { 'text/event-stream': {} }, description: 'Event stream opened.' },
        '400': { description: 'Missing topic parameter or invalid URI template.' },
        '401': _401Response,
      },
      summary: 'Subscribe to updates',
    }),
    validator(
      'query',
      v.object({
        topic: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
        'Last-Event-ID': v.optional(v.string()),
      }),
    ),
    validator('header', v.partial(v.object({ 'last-event-id': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/.well-known/mercure',
    describeRoute({
      externalDocs: {
        description: 'Publishing specification',
        url: 'https://mercure.rocks/spec#publication',
      },
      responses: {
        '200': { content: { 'text/plain': {} }, description: 'The id of this update' },
        '400': { description: 'Invalid request' },
        '401': _401Response,
      },
      summary: 'Publish an update',
    }),
    validator(
      'form',
      v.object({
        data: v.pipe(v.string(), v.description('The content of the new version of this topic.')),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The topic's revision identifier: it will be used as the SSE's `id` property.",
            ),
          ),
        ),
        private: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description(
              'To mark an update as private. If not provided, this update will be public.',
            ),
          ),
        ),
        retry: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description("The SSE's `retry` property (the reconnection time)."),
          ),
        ),
        topic: v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description(
            'IRIs of the updated topic. If this key is present several times, the first occurrence is considered to be the canonical URL of the topic, and other ones are considered to be alternate URLs.',
          ),
        ),
        type: v.optional(
          v.pipe(v.string(), v.description("The SSE's `event` property (a specific event type).")),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions',
    describeRoute({
      externalDocs: {
        description: 'Subscription API',
        url: 'https://mercure.rocks/spec#subscription-api',
      },
      responses: {
        '200': {
          content: { 'application/ld+json': { schema: resolver(SubscriptionsSchema) } },
          description: 'The list of active subscriptions',
        },
        '401': _401Response,
      },
      summary: 'Active subscriptions',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions/:topic',
    describeRoute({
      externalDocs: {
        description: 'Subscription API',
        url: 'https://mercure.rocks/spec#subscription-api',
      },
      responses: {
        '200': {
          content: { 'application/ld+json': { schema: resolver(SubscriptionsSchema) } },
          description: 'The list of active subscriptions',
        },
        '401': _401Response,
      },
      summary: 'Active subscriptions for the given topic',
    }),
    validator('param', v.object({ topic: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions/:topic/:subscriber',
    describeRoute({
      externalDocs: {
        description: 'Subscription API',
        url: 'https://mercure.rocks/spec#active-subscriptions',
      },
      responses: {
        '200': {
          content: { 'application/ld+json': { schema: resolver(SubscriptionsSchema) } },
          description: 'The list of active subscriptions',
        },
        '401': _401Response,
      },
      summary: 'Active subscription for the given topic and subscriber',
    }),
    validator('param', v.object({ topic: v.string(), subscriber: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
