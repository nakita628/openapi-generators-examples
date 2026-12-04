import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  InsertAddressesforSubscriptionRequestSchema,
  UpdateSubscriptionsbySubscriptionIdRequestSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves details of a given customer's subscriptions, searching by that customer's `customerId`.",
      operationId: 'Getsubscriptionstocustomer',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: "Retrieve customer's subscriptions",
      tags: ['Subscriptions'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerId: Schema.String.annotate({ jsonSchemaExamples: ['user@vtex.com.br'] }),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/list',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a list of Subscriptions linked to your store.',
      operationId: 'GetSubscriptionList',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get Subscription List',
      tags: ['Subscriptions'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId',
    describeRoute({
      deprecated: false,
      description: "Lists Subscription's details, searching by `subscriptionId`.",
      operationId: 'GetsubscriptionbyId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Retrieve subscription by ID',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscriptionId',
    describeRoute({
      deprecated: false,
      description:
        'Update, add or alter information of a given Subscription, filtering by `subscriptionId`.',
      operationId: 'UpdateSubscriptionsbySubscriptionId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Update Subscriptions by SubscriptionId',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateSubscriptionsbySubscriptionIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscriptionId/addresses',
    describeRoute({
      deprecated: false,
      description: "Inserts address's information to complement the Subscription details.",
      operationId: 'InsertAddressesforSubscription',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Insert Addresses for Subscription',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Array(InsertAddressesforSubscriptionRequestSchema).annotate({ description: '' }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions/:subscriptionId/cancel',
    describeRoute({
      deprecated: false,
      description:
        'Cancels all Subscriptions of a subscription group. This operation does not have a rollback. Once cancelled, it cannot be re-activated',
      operationId: 'CancelSubscriptionsbySubscriptionId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Cancel Subscriptions by SubscriptionId',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/frequency-options',
    describeRoute({
      deprecated: false,
      description: 'Lists frequency options for the Subscription, filtering by `subscriptionId`.',
      operationId: 'GetfrequencyoptionsbysubscriptionId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get frequency options by subscriptionId',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subscriptionId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
          accept: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/json')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
