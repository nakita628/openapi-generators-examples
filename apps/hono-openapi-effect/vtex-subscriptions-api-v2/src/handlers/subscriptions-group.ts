import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  AdditemsubscriptionGroupIdRequestSchema,
  InsertAddressesbygroupIdRequestSchema,
  UpdateSubscriptionbygroupIdRequestSchema,
} from '../components'

export const subscriptionsGroupHandler = new Hono()
  .get(
    '/subscriptions-group',
    describeRoute({
      deprecated: false,
      description: 'Retrieves all subscription groups in your store.',
      operationId: 'GetAllsubscriptiongroup',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'List All subscription groups',
      tags: ['Subscription Group'],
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
    '/subscriptions-group/list',
    describeRoute({
      deprecated: false,
      description: 'Retrieves a list of Subscription groups in your store.',
      operationId: 'Getsubscriptiongrouplist',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get subscription group list',
      tags: ['Subscription Group'],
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
    '/subscriptions-group/nextPurchase/:dateStr',
    describeRoute({
      deprecated: false,
      description:
        "Lists details of a given subscription group's next purchase, filtering by dateStr.",
      operationId: 'GetNextpurchase',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get Next purchase',
      tags: ['Subscription Group'],
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ dateStr: Schema.String }))),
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
    '/subscriptions-group/simulate/:groupId',
    describeRoute({
      deprecated: false,
      description: 'Retrieves Subscription simulations, filtering by groupId.',
      operationId: 'GetSimulatebysubscription-group',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get Simulation by subscription-group',
      tags: ['Subscription Group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
    '/subscriptions-group/:groupId',
    describeRoute({
      deprecated: false,
      description: 'Lists Subscription details, filtering by `groupId`.',
      operationId: 'GetSubscriptionbygroupId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get Subscription by groupId',
      tags: ['Subscription Group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
    '/subscriptions-group/:groupId',
    describeRoute({
      deprecated: false,
      description: 'Updates a Subscription by `groupId`.',
      operationId: 'UpdateSubscriptionbygroupId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Update Subscription by groupId',
      tags: ['Subscription Group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateSubscriptionbygroupIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions-group/:groupId/additem',
    describeRoute({
      deprecated: false,
      description: 'Adds an SKU to a given Subscription, filtering by groupId.',
      operationId: 'Additemsubscription-groupId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Add Subscription item by groupId',
      tags: ['Subscription Group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
    validator('json', Schema.toStandardSchemaV1(AdditemsubscriptionGroupIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions-group/:groupId/addresses',
    describeRoute({
      deprecated: false,
      description: 'Lists addresses linked to a given Subscription group, filtering by groupId.',
      operationId: 'GetaddressesbygroupId',
      responses: { '200': { description: '', headers: {} } },
      summary: 'Get addresses by groupId',
      tags: ['Subscription Group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: [''] }) }),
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
  .post(
    '/subscriptions-group/:groupId/addresses',
    describeRoute({
      deprecated: false,
      description:
        'Insert address information of a given Subscription group, filtering by groupId.',
      operationId: 'InsertAddressesbygroupId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Insert Addresses by groupId',
      tags: ['Subscription Group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
    validator('json', Schema.toStandardSchemaV1(InsertAddressesbygroupIdRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/subscriptions-group/:groupId/cancel',
    describeRoute({
      deprecated: false,
      description: 'Cancels Subscription by `groupId`',
      operationId: 'CancelSubscriptionbygroupId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Cancel Subscription by groupId',
      tags: ['Subscription Group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
    '/subscriptions-group/:groupId/config',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves details about a given subscription group's configuration, filtering by groupId.",
      operationId: 'GetConfigsubscriptionsgroup',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: "List Subscription group's Configuration",
      tags: ['Subscription Group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
    '/subscriptions-group/:groupId/conversation-message',
    describeRoute({
      deprecated: false,
      description:
        'Retrieves the conversation of a given Subscription group, filtering by groupId.',
      operationId: 'GetConversationMessagebygroupId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get Conversation Message by groupId',
      tags: ['Subscription Group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
    '/subscriptions-group/:groupId/frequency-options',
    describeRoute({
      deprecated: false,
      description: 'Lists frequency options of a given Subscription group, filtering by groupId.',
      operationId: 'GetfrequencyoptionsbygroupId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get frequency options by groupId',
      tags: ['Subscription Group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
    '/subscriptions-group/:groupId/payment-systems',
    describeRoute({
      deprecated: false,
      description:
        "Retrieves payment system's information of a given Subscription group, filtering by groupId.",
      operationId: 'GetpaymentSystembygroupId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Get payment System by groupId',
      tags: ['Subscription Group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
    '/subscriptions-group/:groupId/will-create',
    describeRoute({
      deprecated: false,
      description: "Retrieves Subscription groups listed as 'will create', filtering by groupId.",
      operationId: 'GetwillcreatebygroupId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: "List 'Will create' by groupId",
      tags: ['Subscription Group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ groupId: Schema.String.annotate({ jsonSchemaExamples: ['1'] }) }),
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
  .post(
    '/subscriptions-group/:groupid/instances/:instanceId/retry',
    describeRoute({
      deprecated: false,
      description:
        'Permits the retry of a Subscription group, via API, filtering by groupId and instanceId.',
      operationId: 'RetrysubscriptionbygroupId',
      responses: { '200': { description: 'OK', headers: {} } },
      summary: 'Retry subscription by groupId',
      tags: ['Subscription Group'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          groupid: Schema.String.annotate({ jsonSchemaExamples: ['1'] }),
          instanceId: Schema.String,
        }),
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
