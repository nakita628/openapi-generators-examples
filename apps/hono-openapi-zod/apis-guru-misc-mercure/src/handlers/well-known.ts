import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        topic: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        'Last-Event-ID': z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'last-event-id': z.string().exactOptional() })),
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
      z.object({
        data: z.string().meta({ description: 'The content of the new version of this topic.' }),
        id: z
          .string()
          .meta({
            description:
              "The topic's revision identifier: it will be used as the SSE's `id` property.",
          })
          .exactOptional(),
        private: z
          .stringbool()
          .meta({
            description:
              'To mark an update as private. If not provided, this update will be public.',
          })
          .exactOptional(),
        retry: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: "The SSE's `retry` property (the reconnection time)." })
          .exactOptional(),
        topic: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({
            description:
              'IRIs of the updated topic. If this key is present several times, the first occurrence is considered to be the canonical URL of the topic, and other ones are considered to be alternate URLs.',
          }),
        type: z
          .string()
          .meta({ description: "The SSE's `event` property (a specific event type)." })
          .exactOptional(),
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
    validator('param', z.object({ topic: z.string() })),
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
    validator('param', z.object({ topic: z.string(), subscriber: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
