import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EventSchema, ErrorResponseResponse } from '../components'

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

export const busHandler = new Hono()
  .post(
    '/bus/v1/events',
    describeRoute({
      operationId: 'PostEvent',
      description: 'Publish a new event',
      responses: {
        '201': { description: 'The event was published successfully' },
        '204': {
          description:
            'The event did not need to be published as all subscribers have already been notified',
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          event: EventSchema,
          notifiedSubscribers: Type.Optional(
            Type.Array(Type.String(), {
              description: 'The IDs of subscriptions that have already received this event',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/bus/v1/subscriptions/:subscriptionId',
    describeRoute({
      operationId: 'PutSubscription',
      description: 'Ensures that the subscription exists with the provided configuration',
      responses: {
        '201': { description: 'The subscription exists or was created successfully' },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          topics: Type.Array(Type.String(), { description: 'The topics to subscribe to' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/bus/v1/subscriptions/:subscriptionId/events',
    describeRoute({
      operationId: 'GetSubscriptionEvents',
      description: 'Get new events for the provided subscription',
      responses: {
        '200': {
          description: 'New events',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ events: Type.Array(EventSchema) })),
              ),
            },
          },
        },
        '202': {
          description:
            'No new events are available. Response will block until the client should try again.',
        },
        default: ErrorResponseResponse,
      },
      security: [{}, { JWT: [] }],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ subscriptionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
