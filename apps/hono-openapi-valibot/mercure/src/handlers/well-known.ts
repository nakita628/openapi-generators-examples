import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          match: v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          match_urlpattern: v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'string' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          last_event_id: v.string(),
        }),
      ),
    ),
    validator('header', v.partial(v.object({ 'last-event-id': v.string() }))),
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
      v.object({
        topic: v.pipe(
          v.string(),
          v.description('The IRI of the updated topic. Exactly one topic field is allowed.'),
        ),
        data: v.pipe(v.string(), v.description('The content of the new version of this topic.')),
        private: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.metadata({
                description:
                  'To mark an update as private. If not provided, this update will be public.',
                type: 'boolean',
              }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            v.description(
              'To mark an update as private. If not provided, this update will be public.',
            ),
          ),
        ),
        id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "The topic's revision identifier: it will be used as the SSE's `id` property.",
            ),
          ),
        ),
        type: v.optional(
          v.pipe(v.string(), v.description("The SSE's `event` property (a specific event type).")),
        ),
        retry: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                description: "The SSE's `retry` property (the reconnection time).",
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.description("The SSE's `retry` property (the reconnection time)."),
          ),
        ),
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
    validator('param', v.object({ match_type: v.string(), match: v.string() })),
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
      v.object({ match_type: v.string(), match: v.string(), subscriber: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
