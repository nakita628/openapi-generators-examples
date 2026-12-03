import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateAnEventSubscriptionParametersSchema,
  ErrorSchema,
  EventSubscriptionSchema,
  EventSubscriptionListSchema,
  UpdateAnEventSubscriptionParametersSchema,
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

export const eventSubscriptionsHandler = new Hono()
  .get(
    '/event_subscriptions',
    describeRoute({
      operationId: 'list_event_subscriptions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(EventSubscriptionListSchema)),
            },
          },
          description: 'Event Subscription List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Event Subscriptions',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.String({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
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
  .post(
    '/event_subscriptions',
    describeRoute({
      operationId: 'create_an_event_subscription',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventSubscriptionSchema)) },
          },
          description: 'Event Subscription',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Create an Event Subscription',
    }),
    validator('json', toStandardSchemaV1(CreateAnEventSubscriptionParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/event_subscriptions/:event_subscription_id',
    describeRoute({
      operationId: 'retrieve_an_event_subscription',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventSubscriptionSchema)) },
          },
          description: 'Event Subscription',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Event Subscription',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          event_subscription_id: Type.String({
            description: 'The identifier of the Event Subscription.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/event_subscriptions/:event_subscription_id',
    describeRoute({
      operationId: 'update_an_event_subscription',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(EventSubscriptionSchema)) },
          },
          description: 'Event Subscription',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Update an Event Subscription',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          event_subscription_id: Type.String({
            description: 'The identifier of the Event Subscription.',
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateAnEventSubscriptionParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
