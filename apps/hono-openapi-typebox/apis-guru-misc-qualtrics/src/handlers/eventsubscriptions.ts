import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { EventSubscriptionsResponseSchema, SubscribeToEventBodySchema } from '../components'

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

export const eventsubscriptionsHandler = new Hono()
  .post(
    '/eventsubscriptions/',
    describeRoute({
      description: 'Subscribe to response event',
      operationId: 'WhenAResponseIsReceived',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventSubscriptionsResponseSchema)),
            },
          },
          description: 'OK - web hook registered',
          headers: {},
        },
      },
      summary: 'Triggers when a response is submitted to a qualtrics survey',
    }),
    validator('json', toStandardSchemaV1(SubscribeToEventBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/eventsubscriptions/',
    describeRoute({
      description: 'Remove event subscription',
      operationId: 'WebhookDelete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventSubscriptionsResponseSchema)),
            },
          },
          description: '',
          headers: {},
        },
      },
      summary: 'Remove subscription to response event',
    }),
    validator('json', toStandardSchemaV1(SubscribeToEventBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/eventsubscriptions/:SubscriptionId',
    describeRoute({
      description: 'Get event subscriptions',
      operationId: 'GetEventSubscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventSubscriptionsResponseSchema)),
            },
          },
          description: 'Event subscriptions',
          headers: {},
        },
      },
      summary: 'Get event subscriptions',
    }),
    validator('param', toStandardSchemaV1(Type.Object({ SubscriptionId: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
