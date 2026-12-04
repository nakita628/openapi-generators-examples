import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ReportResponseSchema,
  SimulateResponseVOSchema,
  StorePlanSchema,
  SubscriptionCycleResponseSchema,
  SubscriptionGroupRequestSchema,
  SubscriptionGroupResponseSchema,
  SubscriptionReportSchema,
  SubscriptionThinItemRequestSchema,
  SubscriptionUpdateRequestV3Schema,
  UpdateItemInputSchema,
  SettingsSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/rns/pub/cycles',
    describeRoute({
      description: 'List cycles filtering by some arguments.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SubscriptionCycleResponseSchema).array()) },
            'text/json': { schema: resolver(type(SubscriptionCycleResponseSchema).array()) },
            'text/plain': { schema: resolver(type(SubscriptionCycleResponseSchema).array()) },
          },
          description: 'OK',
        },
      },
      summary: 'List cycles',
      tags: ['Cycles'],
    }),
    validator(
      'query',
      type({
        'beginDate?': 'string | null',
        'endDate?': 'string | null',
        'subscriptionId?': 'string | null',
        'customerEmail?': 'string | null',
        'status?': 'string | null',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pub/cycles/:cycleId',
    describeRoute({
      description: 'Retrieve a specific cycle by its ID.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SubscriptionCycleResponseSchema) },
            'text/json': { schema: resolver(SubscriptionCycleResponseSchema) },
            'text/plain': { schema: resolver(SubscriptionCycleResponseSchema) },
          },
          description: 'OK',
        },
      },
      summary: 'Get cycle details',
      tags: ['Cycles'],
    }),
    validator('param', type({ cycleId: 'string | null' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/pub/cycles/:cycleId/retry',
    describeRoute({
      description:
        'Every subscription order has an execution count called cycle, which determines the position of an order counting from when the shopper subscribed. This endpoint reruns a cycle that is currently in error state.',
      responses: { '200': { description: 'OK' } },
      summary: 'Retry cycle',
      tags: ['Cycles'],
    }),
    validator('param', type({ cycleId: 'string | null' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pub/subscriptions',
    describeRoute({
      description: 'List subscriptions filtering by some arguments.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SubscriptionGroupResponseSchema).array()) },
            'text/json': { schema: resolver(type(SubscriptionGroupResponseSchema).array()) },
            'text/plain': { schema: resolver(type(SubscriptionGroupResponseSchema).array()) },
          },
          description: 'Requested subscriptions',
        },
      },
      summary: 'List subscriptions',
      tags: ['Subscriptions'],
    }),
    validator(
      'query',
      type({
        'customerEmail?': 'string | null',
        'status?': 'string | null',
        'addressId?': 'string | null',
        'paymentId?': 'string | null',
        'planId?': 'string | null',
        'nextPurchaseDate?': 'string | null',
        'originalOrderId?': 'string | null',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/pub/subscriptions',
    describeRoute({
      description: 'Create a new subscription.',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(SubscriptionGroupResponseSchema) },
            'text/json': { schema: resolver(SubscriptionGroupResponseSchema) },
            'text/plain': { schema: resolver(SubscriptionGroupResponseSchema) },
          },
          description: 'Subscription created',
        },
      },
      summary: 'Create subscription',
      tags: ['Subscriptions'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SubscriptionGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/pub/subscriptions/simulate',
    describeRoute({
      description:
        'Simulates an order made by subscriptions on checkout and retrieves the current price for items and shipping.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SimulateResponseVOSchema) },
            'text/json': { schema: resolver(SimulateResponseVOSchema) },
            'text/plain': { schema: resolver(SimulateResponseVOSchema) },
          },
          description: 'Simulation result',
        },
      },
      summary: 'Calculate the current prices for the provided subscription template',
      tags: ['Subscriptions'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SubscriptionGroupRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pub/subscriptions/:id',
    describeRoute({
      description: 'Retrieve a specific subscription by its ID.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SubscriptionGroupResponseSchema) },
            'text/json': { schema: resolver(SubscriptionGroupResponseSchema) },
            'text/plain': { schema: resolver(SubscriptionGroupResponseSchema) },
          },
          description: 'Requested subscription',
        },
      },
      summary: 'Get subscription details',
      tags: ['Subscriptions'],
    }),
    validator('param', type({ id: 'string | null' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/rns/pub/subscriptions/:id',
    describeRoute({
      description: 'Update a specific subscription.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SubscriptionGroupResponseSchema) },
            'text/json': { schema: resolver(SubscriptionGroupResponseSchema) },
            'text/plain': { schema: resolver(SubscriptionGroupResponseSchema) },
          },
          description: 'Subscription successfully updated',
        },
      },
      summary: 'Update subscription',
      tags: ['Subscriptions'],
    }),
    validator('param', type({ id: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SubscriptionUpdateRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/pub/subscriptions/:id/items',
    describeRoute({
      description: 'Add a new item to a given subscription.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SubscriptionGroupResponseSchema) },
            'text/json': { schema: resolver(SubscriptionGroupResponseSchema) },
            'text/plain': { schema: resolver(SubscriptionGroupResponseSchema) },
          },
          description: 'Subscription successfully updated',
        },
      },
      summary: 'Add item to subscription',
      tags: ['Subscriptions'],
    }),
    validator('param', type({ id: 'string | null' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SubscriptionThinItemRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/rns/pub/subscriptions/:id/items/:itemId',
    describeRoute({
      description: 'Removes a specific item from a given subscription',
      responses: { '200': { description: 'Success' } },
      summary: 'Remove items from a subscription.',
      tags: ['Subscriptions'],
    }),
    validator('param', type({ id: 'string | null', itemId: 'string | null' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/rns/pub/subscriptions/:id/items/:itemId',
    describeRoute({
      description: 'Edit a given item on a specific subscription',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SubscriptionGroupResponseSchema) },
            'text/json': { schema: resolver(SubscriptionGroupResponseSchema) },
            'text/plain': { schema: resolver(SubscriptionGroupResponseSchema) },
          },
          description: 'Subscription updated',
        },
      },
      summary: 'Edit items on a subscription.',
      tags: ['Subscriptions'],
    }),
    validator('param', type({ id: 'string | null', itemId: 'string | null' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', UpdateItemInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/pub/subscriptions/:id/simulate',
    describeRoute({
      description:
        'Simulates an order made by the specific subscription on checkout and retrieves the current price for items and shipping.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(SimulateResponseVOSchema) },
            'text/json': { schema: resolver(SimulateResponseVOSchema) },
            'text/plain': { schema: resolver(SimulateResponseVOSchema) },
          },
          description: 'Simulation result',
        },
      },
      summary: 'Calculate the current prices for a specific subscription',
      tags: ['Subscriptions'],
    }),
    validator('param', type({ id: 'string | null' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pub/subscriptions/:subscriptionId/conversation-message',
    describeRoute({
      description:
        'Retrieve all conversation messages sent to a customer regarding a given subscription.',
      responses: {
        '200': {
          content: {
            'application/json': {
              example: [
                {
                  attachmentNames: ['string'],
                  body: 'string',
                  date: '2021-08-31T22:50:53.564Z',
                  firstWords: 'string',
                  from: {
                    aliasMaskType: 'string',
                    conversationRelatedTo: 'string',
                    conversationSubject: 'string',
                    email: 'string',
                    emailAlias: 'string',
                    name: 'string',
                    role: 'string',
                  },
                  hasAttachment: true,
                  id: 'string',
                  subject: 'string',
                  to: [
                    {
                      aliasMaskType: 'string',
                      conversationRelatedTo: 'string',
                      conversationSubject: 'string',
                      email: 'string',
                      emailAlias: 'string',
                      name: 'string',
                      role: 'string',
                    },
                  ],
                },
              ],
              schema: resolver(
                type(
                  type({
                    'attachmentNames?': type('string[]').describe('Attachment names.'),
                    'body?': type('string').describe("HTML content of the message's body."),
                    'date?': type('string').describe('Date of message.'),
                    'firstWords?': type('string').describe('First words of the message text.'),
                    'from?': type({
                      'aliasMaskType?': type('string').describe('Alias mask type.'),
                      'conversationRelatedTo?': type('string').describe(
                        'ID of the subscription related to the message.',
                      ),
                      'conversationSubject?': type('string').describe('Subject of conversation.'),
                      'email?': type('string').describe('Email address.'),
                      'emailAlias?': type('string').describe('Email alias.'),
                      'name?': type('string').describe('Name.'),
                      'role?': type('string').describe('Role.'),
                    }).describe('Information regarding the message sender.'),
                    'hasAttachment?': type('boolean').describe(
                      'Indicates whether the message has at least one attachment.',
                    ),
                    'id?': type('string').describe('Message ID'),
                    'subject?': type('string').describe('Message subject.'),
                    'to?': type(
                      type({
                        'aliasMaskType?': type('string').describe('Alias mask type.'),
                        'conversationRelatedTo?': type('string').describe(
                          'ID of the subscription related to the message.',
                        ),
                        'conversationSubject?': type('string').describe('Subject of conversation.'),
                        'email?': type('string').describe('Email address.'),
                        'emailAlias?': type('string').describe('Email alias.'),
                        'name?': type('string').describe('Name.'),
                        'role?': type('string').describe('Role.'),
                      }),
                    )
                      .array()
                      .describe('Information regarding the message receivers.'),
                  }),
                ).array(),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get conversation messages',
      tags: ['Subscriptions'],
    }),
    validator('param', type({ subscriptionId: 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pvt/plans',
    describeRoute({
      description: 'List plans filtering by some arguments.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(StorePlanSchema).array()) },
            'text/json': { schema: resolver(type(StorePlanSchema).array()) },
            'text/plain': { schema: resolver(type(StorePlanSchema).array()) },
          },
          description: 'Requested plans',
        },
      },
      summary: 'List plans',
      tags: ['Plans'],
    }),
    validator(
      'query',
      type({
        'periodicity?': 'string | null',
        'interval?': 'string | null',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'size?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pvt/plans/:id',
    describeRoute({
      description: 'This endpoint retrieves a specific plan by its ID.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(StorePlanSchema) },
            'text/json': { schema: resolver(StorePlanSchema) },
            'text/plain': { schema: resolver(StorePlanSchema) },
          },
          description: 'Requested plan',
        },
      },
      summary: 'Get plan details',
      tags: ['Plans'],
    }),
    validator('param', type({ id: 'string | null' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pvt/reports',
    describeRoute({
      description: 'List all report templates available.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(type(SubscriptionReportSchema).array()) },
            'text/json': { schema: resolver(type(SubscriptionReportSchema).array()) },
            'text/plain': { schema: resolver(type(SubscriptionReportSchema).array()) },
          },
          description: 'Requested report templates',
        },
      },
      summary: 'List report templates',
      tags: ['Reports'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/pvt/reports/:reportName/documents',
    describeRoute({
      description:
        'This endpoint creates a new report in the format of a CSV file and sends it via email. You can generate one of the following reports: \n\n - subscriptionsWithStatus \n\n - subscriptionsScheduledBetweenDate \n\n - subscriptionsUpdatedBetweenDate \n\n - subscriptionsCreatedBetweenDate \n\n - executionsBetweenDate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ReportResponseSchema) },
            'text/json': { schema: resolver(ReportResponseSchema) },
            'text/plain': { schema: resolver(ReportResponseSchema) },
          },
          description: 'Requested report',
        },
      },
      summary: 'Generate report',
      tags: ['Reports'],
    }),
    validator('param', type({ reportName: 'string | null' })),
    validator('query', type({ 'email?': 'string', 'beginDate?': 'string', 'endDate?': 'string' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pvt/reports/:reportName/documents/:documentId',
    describeRoute({
      description: 'Retrieve a specific report document by its Id.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(ReportResponseSchema) },
            'text/json': { schema: resolver(ReportResponseSchema) },
            'text/plain': { schema: resolver(ReportResponseSchema) },
          },
          description: 'Requested report document',
        },
      },
      summary: 'Get report document details',
      tags: ['Reports'],
    }),
    validator('param', type({ reportName: 'string | null', documentId: 'string | null' })),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/settings',
    describeRoute({
      deprecated: false,
      description: 'List the details of the settings of a given subscription.',
      operationId: 'GetSettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SettingsSchema) } },
          description: 'OK',
        },
      },
      summary: 'Get Subscription Settings',
      tags: ['Settings'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/settings',
    describeRoute({
      deprecated: false,
      description: 'Edits Subscriptions settings in your store.',
      operationId: 'EditSettings',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SettingsSchema) } },
          description: 'OK',
        },
      },
      summary: 'Edit Subscriptions settings',
      tags: ['Settings'],
    }),
    validator('header', type({ 'content-type': 'string', accept: 'string' })),
    validator('json', SettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
