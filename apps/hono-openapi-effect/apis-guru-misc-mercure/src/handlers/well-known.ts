import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topic: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ),
          'Last-Event-ID': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({ 'last-event-id': Schema.optionalKey(Schema.String) }),
      ),
    ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.String.annotate({
            description: 'The content of the new version of this topic.',
          }),
          id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                "The topic's revision identifier: it will be used as the SSE's `id` property.",
            }),
          ),
          private: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            )
              .pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              )
              .annotate({
                description:
                  'To mark an update as private. If not provided, this update will be public.',
              }),
          ),
          retry: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt())
              .annotate({ description: "The SSE's `retry` property (the reconnection time)." }),
          ),
          topic: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({
            description:
              'IRIs of the updated topic. If this key is present several times, the first occurrence is considered to be the canonical URL of the topic, and other ones are considered to be alternate URLs.',
          }),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: "The SSE's `event` property (a specific event type).",
            }),
          ),
        }),
      ),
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
          content: {
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionsSchema)),
            },
          },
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
          content: {
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionsSchema)),
            },
          },
          description: 'The list of active subscriptions',
        },
        '401': _401Response,
      },
      summary: 'Active subscriptions for the given topic',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ topic: Schema.String }))),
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
          content: {
            'application/ld+json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionsSchema)),
            },
          },
          description: 'The list of active subscriptions',
        },
        '401': _401Response,
      },
      summary: 'Active subscription for the given topic and subscriber',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ topic: Schema.String, subscriber: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
