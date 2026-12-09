import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  SubscriptionsSchema,
  ProtectedResourceMetadataSchema,
  _401Response,
  _403Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
      toStandardSchemaV1(
        Type.Object({
          match: Type.Optional(Type.Array(Type.String())),
          match_urlpattern: Type.Optional(Type.Array(Type.String())),
          last_event_id: Type.Optional(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'last-event-id': Type.Optional(Type.String()) })),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          topic: Type.String({
            description: 'The IRI of the updated topic. Exactly one topic field is allowed.',
          }),
          data: Type.String({ description: 'The content of the new version of this topic.' }),
          private: Type.Optional(
            Codec(
              Type.String({
                description:
                  'To mark an update as private. If not provided, this update will be public.',
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          id: Type.Optional(
            Type.String({
              description:
                "The topic's revision identifier: it will be used as the SSE's `id` property.",
            }),
          ),
          type: Type.Optional(
            Type.String({ description: "The SSE's `event` property (a specific event type)." }),
          ),
          retry: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({
                  description: "The SSE's `retry` property (the reconnection time).",
                  pattern: '^-?(?:0|[1-9]\\d*)$',
                }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ProtectedResourceMetadataSchema)),
            },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionsSchema)) },
          },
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionsSchema)) },
          },
        },
        '401': _401Response,
        '403': _403Response,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ match_type: Type.String(), match: Type.String() })),
    ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SubscriptionsSchema)) },
          },
        },
        '401': _401Response,
        '403': _403Response,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ match_type: Type.String(), match: Type.String(), subscriber: Type.String() }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
