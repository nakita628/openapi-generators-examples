import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { SubscriptionsSchema, _401Response } from '../components'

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
      toStandardSchemaV1(
        Type.Object({
          topic: Type.Array(Type.String()),
          'Last-Event-ID': Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({
          data: Type.String({ description: 'The content of the new version of this topic.' }),
          id: Type.Optional(
            Type.String({
              description:
                "The topic's revision identifier: it will be used as the SSE's `id` property.",
            }),
          ),
          private: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          retry: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          topic: Type.Array(Type.String(), {
            description:
              'IRIs of the updated topic. If this key is present several times, the first occurrence is considered to be the canonical URL of the topic, and other ones are considered to be alternate URLs.',
          }),
          type: Type.Optional(
            Type.String({ description: "The SSE's `event` property (a specific event type)." }),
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
            'application/ld+json': { schema: resolver(toStandardSchemaV1(SubscriptionsSchema)) },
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
            'application/ld+json': { schema: resolver(toStandardSchemaV1(SubscriptionsSchema)) },
          },
          description: 'The list of active subscriptions',
        },
        '401': _401Response,
      },
      summary: 'Active subscriptions for the given topic',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ topic: Type.String() }))),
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
            'application/ld+json': { schema: resolver(toStandardSchemaV1(SubscriptionsSchema)) },
          },
          description: 'The list of active subscriptions',
        },
        '401': _401Response,
      },
      summary: 'Active subscription for the given topic and subscriber',
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ topic: Type.String(), subscriber: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
