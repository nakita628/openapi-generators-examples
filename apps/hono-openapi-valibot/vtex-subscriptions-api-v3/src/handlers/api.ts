import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
            'application/json': { schema: resolver(v.array(SubscriptionCycleResponseSchema)) },
            'text/json': { schema: resolver(v.array(SubscriptionCycleResponseSchema)) },
            'text/plain': { schema: resolver(v.array(SubscriptionCycleResponseSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'List cycles',
      tags: ['Cycles'],
    }),
    validator(
      'query',
      v.object({
        beginDate: v.optional(v.nullable(v.string())),
        endDate: v.optional(v.nullable(v.string())),
        subscriptionId: v.optional(v.nullable(v.string())),
        customerEmail: v.optional(v.nullable(v.string())),
        status: v.optional(v.nullable(v.string())),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator('param', v.object({ cycleId: v.nullable(v.string()) })),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator('param', v.object({ cycleId: v.nullable(v.string()) })),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pub/subscriptions',
    describeRoute({
      description: 'List subscriptions filtering by some arguments.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(SubscriptionGroupResponseSchema)) },
            'text/json': { schema: resolver(v.array(SubscriptionGroupResponseSchema)) },
            'text/plain': { schema: resolver(v.array(SubscriptionGroupResponseSchema)) },
          },
          description: 'Requested subscriptions',
        },
      },
      summary: 'List subscriptions',
      tags: ['Subscriptions'],
    }),
    validator(
      'query',
      v.object({
        customerEmail: v.optional(v.nullable(v.string())),
        status: v.optional(v.nullable(v.string())),
        addressId: v.optional(v.nullable(v.string())),
        paymentId: v.optional(v.nullable(v.string())),
        planId: v.optional(v.nullable(v.string())),
        nextPurchaseDate: v.optional(v.nullable(v.string())),
        originalOrderId: v.optional(v.nullable(v.string())),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator('param', v.object({ id: v.nullable(v.string()) })),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator('param', v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['4002961'] })) })),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator('param', v.object({ id: v.nullable(v.string()) })),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator('param', v.object({ id: v.nullable(v.string()), itemId: v.nullable(v.string()) })),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator('param', v.object({ id: v.nullable(v.string()), itemId: v.nullable(v.string()) })),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator('param', v.object({ id: v.nullable(v.string()) })),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
                v.array(
                  v.partial(
                    v.object({
                      attachmentNames: v.pipe(
                        v.array(v.string()),
                        v.description('Attachment names.'),
                      ),
                      body: v.pipe(
                        v.string(),
                        v.description("HTML content of the message's body."),
                      ),
                      date: v.pipe(v.string(), v.description('Date of message.')),
                      firstWords: v.pipe(
                        v.string(),
                        v.description('First words of the message text.'),
                      ),
                      from: v.pipe(
                        v.partial(
                          v.object({
                            aliasMaskType: v.pipe(v.string(), v.description('Alias mask type.')),
                            conversationRelatedTo: v.pipe(
                              v.string(),
                              v.description('ID of the subscription related to the message.'),
                            ),
                            conversationSubject: v.pipe(
                              v.string(),
                              v.description('Subject of conversation.'),
                            ),
                            email: v.pipe(v.string(), v.description('Email address.')),
                            emailAlias: v.pipe(v.string(), v.description('Email alias.')),
                            name: v.pipe(v.string(), v.description('Name.')),
                            role: v.pipe(v.string(), v.description('Role.')),
                          }),
                        ),
                        v.description('Information regarding the message sender.'),
                      ),
                      hasAttachment: v.pipe(
                        v.boolean(),
                        v.description('Indicates whether the message has at least one attachment.'),
                      ),
                      id: v.pipe(v.string(), v.description('Message ID')),
                      subject: v.pipe(v.string(), v.description('Message subject.')),
                      to: v.pipe(
                        v.array(
                          v.partial(
                            v.object({
                              aliasMaskType: v.pipe(v.string(), v.description('Alias mask type.')),
                              conversationRelatedTo: v.pipe(
                                v.string(),
                                v.description('ID of the subscription related to the message.'),
                              ),
                              conversationSubject: v.pipe(
                                v.string(),
                                v.description('Subject of conversation.'),
                              ),
                              email: v.pipe(v.string(), v.description('Email address.')),
                              emailAlias: v.pipe(v.string(), v.description('Email alias.')),
                              name: v.pipe(v.string(), v.description('Name.')),
                              role: v.pipe(v.string(), v.description('Role.')),
                            }),
                          ),
                        ),
                        v.description('Information regarding the message receivers.'),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get conversation messages',
      tags: ['Subscriptions'],
    }),
    validator('param', v.object({ subscriptionId: v.optional(v.string(), '123456789abc') })),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pvt/plans',
    describeRoute({
      description: 'List plans filtering by some arguments.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(StorePlanSchema)) },
            'text/json': { schema: resolver(v.array(StorePlanSchema)) },
            'text/plain': { schema: resolver(v.array(StorePlanSchema)) },
          },
          description: 'Requested plans',
        },
      },
      summary: 'List plans',
      tags: ['Plans'],
    }),
    validator(
      'query',
      v.object({
        periodicity: v.optional(v.nullable(v.string())),
        interval: v.optional(v.nullable(v.string())),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        size: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator('param', v.object({ id: v.nullable(v.string()) })),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pvt/reports',
    describeRoute({
      description: 'List all report templates available.',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(v.array(SubscriptionReportSchema)) },
            'text/json': { schema: resolver(v.array(SubscriptionReportSchema)) },
            'text/plain': { schema: resolver(v.array(SubscriptionReportSchema)) },
          },
          description: 'Requested report templates',
        },
      },
      summary: 'List report templates',
      tags: ['Reports'],
    }),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator('param', v.object({ reportName: v.nullable(v.string()) })),
    validator(
      'query',
      v.object({
        email: v.optional(v.string(), 'receiver@email.com'),
        beginDate: v.optional(v.string(), '2022-09-01'),
        endDate: v.optional(v.string(), '2022-10-01'),
      }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator(
      'param',
      v.object({ reportName: v.nullable(v.string()), documentId: v.nullable(v.string()) }),
    ),
    validator(
      'header',
      v.object({
        'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
        accept: v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
      }),
    ),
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
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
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
    validator(
      'header',
      v.object({
        'content-type': v.optional(v.string(), 'application/json'),
        accept: v.optional(v.string(), 'application/json'),
      }),
    ),
    validator('json', SettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
