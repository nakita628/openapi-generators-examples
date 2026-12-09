import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SubscriptionsSchema,
  ProtectedResourceMetadataSchema,
  _401Response,
  _403Response,
} from '../components'

export const wellKnownHandler = new Hono()
  .get(
    '/.well-known/mercure',
    describeRoute({
      summary: 'Subscribe to updates',
      externalDocs: {
        description: 'Subscription specification',
        url: 'https://mercure.rocks/spec#subscription',
      },
      responses: {
        '200': {
          description: 'Event stream opened.',
          headers: {
            'Mercure-Last-Event-ID': {
              description:
                'The id of the event preceding the first one sent, or the reserved value earliest when there is none. Set whenever the request carried a resumption cursor; compare it with the requested id to detect data loss.',
              schema: { type: 'string' },
            },
          },
          content: { 'text/event-stream': {} },
        },
        '400': { description: 'Missing or invalid topic matcher parameter.' },
        '401': _401Response,
      },
    }),
    validator(
      'query',
      z.object({
        match: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        match_urlpattern: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        last_event_id: z.string().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'last-event-id': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/.well-known/mercure',
    describeRoute({
      summary: 'Publish an update',
      externalDocs: {
        description: 'Publishing specification',
        url: 'https://mercure.rocks/spec#publication',
      },
      responses: {
        '200': { description: 'The id of this update', content: { 'text/plain': {} } },
        '400': { description: 'Invalid request' },
        '401': _401Response,
        '403': _403Response,
      },
    }),
    validator(
      'form',
      z.object({
        topic: z
          .string()
          .meta({
            description: 'The IRI of the updated topic. Exactly one topic field is allowed.',
          }),
        data: z.string().meta({ description: 'The content of the new version of this topic.' }),
        private: z
          .stringbool()
          .meta({
            description:
              'To mark an update as private. If not provided, this update will be public.',
          })
          .exactOptional(),
        id: z
          .string()
          .meta({
            description:
              "The topic's revision identifier: it will be used as the SSE's `id` property.",
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: "The SSE's `event` property (a specific event type)." })
          .exactOptional(),
        retry: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ description: "The SSE's `retry` property (the reconnection time)." })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/oauth-protected-resource/.well-known/mercure',
    describeRoute({
      summary: 'OAuth 2.0 protected resource metadata',
      description:
        'RFC 9728 protected resource metadata for the hub, advertising its resource identifier, accepted bearer methods, and (when configured) authorization servers.',
      externalDocs: {
        description: 'Protected resource metadata',
        url: 'https://mercure.rocks/spec#protected-resource-metadata',
      },
      security: [],
      responses: {
        '200': {
          description: 'The protected resource metadata document',
          content: { 'application/json': { schema: resolver(ProtectedResourceMetadataSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions',
    describeRoute({
      summary: 'Active subscriptions',
      externalDocs: {
        description: 'Subscription API',
        url: 'https://mercure.rocks/spec#subscription-api',
      },
      responses: {
        '200': {
          description: 'The list of active subscriptions',
          content: { 'application/json': { schema: resolver(SubscriptionsSchema) } },
        },
        '401': _401Response,
        '403': _403Response,
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions/:match_type/:match',
    describeRoute({
      summary: 'Active subscriptions for the given topic matcher',
      externalDocs: {
        description: 'Subscription API',
        url: 'https://mercure.rocks/spec#subscription-api',
      },
      responses: {
        '200': {
          description: 'The list of active subscriptions',
          content: { 'application/json': { schema: resolver(SubscriptionsSchema) } },
        },
        '401': _401Response,
        '403': _403Response,
      },
    }),
    validator('param', z.object({ match_type: z.string(), match: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/.well-known/mercure/subscriptions/:match_type/:match/:subscriber',
    describeRoute({
      summary: 'Active subscription for the given matcher and subscriber',
      externalDocs: {
        description: 'Subscription API',
        url: 'https://mercure.rocks/spec#active-subscriptions',
      },
      responses: {
        '200': {
          description: 'The list of active subscriptions',
          content: { 'application/json': { schema: resolver(SubscriptionsSchema) } },
        },
        '401': _401Response,
        '403': _403Response,
      },
    }),
    validator(
      'param',
      z.object({ match_type: z.string(), match: z.string(), subscriber: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
