import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'match?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'match_urlpattern?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'last_event_id?': 'string',
      }),
    ),
    validator('header', type({ 'last-event-id?': 'string' })),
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
      type({
        topic: type('string').describe(
          'The IRI of the updated topic. Exactly one topic field is allowed.',
        ),
        data: type('string').describe('The content of the new version of this topic.'),
        'private?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('To mark an update as private. If not provided, this update will be public.'),
        'id?': type('string').describe(
          "The topic's revision identifier: it will be used as the SSE's `id` property.",
        ),
        'type?': type('string').describe("The SSE's `event` property (a specific event type)."),
        'retry?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .describe("The SSE's `retry` property (the reconnection time)."),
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
    validator('param', type({ match_type: 'string', match: 'string' })),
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
    validator('param', type({ match_type: 'string', match: 'string', subscriber: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
