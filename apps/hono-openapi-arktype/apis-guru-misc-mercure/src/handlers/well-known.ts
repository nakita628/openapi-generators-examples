import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        topic: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'Last-Event-ID?': 'string',
      }),
    ),
    validator('header', type({ 'last-event-id?': 'string' })),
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
      type({
        data: type('string').describe('The content of the new version of this topic.'),
        'id?': type('string').describe(
          "The topic's revision identifier: it will be used as the SSE's `id` property.",
        ),
        'private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('To mark an update as private. If not provided, this update will be public.'),
        'retry?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe("The SSE's `retry` property (the reconnection time)."),
        topic: type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]')
          .describe(
            'IRIs of the updated topic. If this key is present several times, the first occurrence is considered to be the canonical URL of the topic, and other ones are considered to be alternate URLs.',
          ),
        'type?': type('string').describe("The SSE's `event` property (a specific event type)."),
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
    validator('param', type({ topic: 'string' })),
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
    validator('param', type({ topic: 'string', subscriber: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
