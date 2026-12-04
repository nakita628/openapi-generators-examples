import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
            'application/json': { schema: resolver(z.array(SubscriptionCycleResponseSchema)) },
            'text/json': { schema: resolver(z.array(SubscriptionCycleResponseSchema)) },
            'text/plain': { schema: resolver(z.array(SubscriptionCycleResponseSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'List cycles',
      tags: ['Cycles'],
    }),
    validator(
      'query',
      z.object({
        beginDate: z.string().nullable().exactOptional(),
        endDate: z.string().nullable().exactOptional(),
        subscriptionId: z.string().nullable().exactOptional(),
        customerEmail: z.string().nullable().exactOptional(),
        status: z.string().nullable().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(15)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
    validator('param', z.object({ cycleId: z.string().nullable() })),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
    validator('param', z.object({ cycleId: z.string().nullable() })),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
            'application/json': { schema: resolver(z.array(SubscriptionGroupResponseSchema)) },
            'text/json': { schema: resolver(z.array(SubscriptionGroupResponseSchema)) },
            'text/plain': { schema: resolver(z.array(SubscriptionGroupResponseSchema)) },
          },
          description: 'Requested subscriptions',
        },
      },
      summary: 'List subscriptions',
      tags: ['Subscriptions'],
    }),
    validator(
      'query',
      z.object({
        customerEmail: z.string().nullable().exactOptional(),
        status: z.string().nullable().exactOptional(),
        addressId: z.string().nullable().exactOptional(),
        paymentId: z.string().nullable().exactOptional(),
        planId: z.string().nullable().exactOptional(),
        nextPurchaseDate: z.string().nullable().exactOptional(),
        originalOrderId: z.string().nullable().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(15)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
    validator('param', z.object({ id: z.string().nullable() })),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
    validator('param', z.object({ id: z.string().meta({ examples: ['4002961'] }) })),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
    validator('param', z.object({ id: z.string().nullable() })),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
    validator('param', z.object({ id: z.string().nullable(), itemId: z.string().nullable() })),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
    validator('param', z.object({ id: z.string().nullable(), itemId: z.string().nullable() })),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
    validator('param', z.object({ id: z.string().nullable() })),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
                z.array(
                  z.object({
                    attachmentNames: z
                      .array(z.string())
                      .meta({ description: 'Attachment names.' })
                      .exactOptional(),
                    body: z
                      .string()
                      .meta({ description: "HTML content of the message's body." })
                      .exactOptional(),
                    date: z.string().meta({ description: 'Date of message.' }).exactOptional(),
                    firstWords: z
                      .string()
                      .meta({ description: 'First words of the message text.' })
                      .exactOptional(),
                    from: z
                      .object({
                        aliasMaskType: z
                          .string()
                          .meta({ description: 'Alias mask type.' })
                          .exactOptional(),
                        conversationRelatedTo: z
                          .string()
                          .meta({ description: 'ID of the subscription related to the message.' })
                          .exactOptional(),
                        conversationSubject: z
                          .string()
                          .meta({ description: 'Subject of conversation.' })
                          .exactOptional(),
                        email: z.string().meta({ description: 'Email address.' }).exactOptional(),
                        emailAlias: z
                          .string()
                          .meta({ description: 'Email alias.' })
                          .exactOptional(),
                        name: z.string().meta({ description: 'Name.' }).exactOptional(),
                        role: z.string().meta({ description: 'Role.' }).exactOptional(),
                      })
                      .meta({ description: 'Information regarding the message sender.' })
                      .exactOptional(),
                    hasAttachment: z
                      .boolean()
                      .meta({
                        description: 'Indicates whether the message has at least one attachment.',
                      })
                      .exactOptional(),
                    id: z.string().meta({ description: 'Message ID' }).exactOptional(),
                    subject: z.string().meta({ description: 'Message subject.' }).exactOptional(),
                    to: z
                      .array(
                        z.object({
                          aliasMaskType: z
                            .string()
                            .meta({ description: 'Alias mask type.' })
                            .exactOptional(),
                          conversationRelatedTo: z
                            .string()
                            .meta({ description: 'ID of the subscription related to the message.' })
                            .exactOptional(),
                          conversationSubject: z
                            .string()
                            .meta({ description: 'Subject of conversation.' })
                            .exactOptional(),
                          email: z.string().meta({ description: 'Email address.' }).exactOptional(),
                          emailAlias: z
                            .string()
                            .meta({ description: 'Email alias.' })
                            .exactOptional(),
                          name: z.string().meta({ description: 'Name.' }).exactOptional(),
                          role: z.string().meta({ description: 'Role.' }).exactOptional(),
                        }),
                      )
                      .meta({ description: 'Information regarding the message receivers.' })
                      .exactOptional(),
                  }),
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
    validator('param', z.object({ subscriptionId: z.string().default('123456789abc') })),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
            'application/json': { schema: resolver(z.array(StorePlanSchema)) },
            'text/json': { schema: resolver(z.array(StorePlanSchema)) },
            'text/plain': { schema: resolver(z.array(StorePlanSchema)) },
          },
          description: 'Requested plans',
        },
      },
      summary: 'List plans',
      tags: ['Plans'],
    }),
    validator(
      'query',
      z.object({
        periodicity: z.string().nullable().exactOptional(),
        interval: z.string().nullable().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(15)
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
    validator('param', z.object({ id: z.string().nullable() })),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
            'application/json': { schema: resolver(z.array(SubscriptionReportSchema)) },
            'text/json': { schema: resolver(z.array(SubscriptionReportSchema)) },
            'text/plain': { schema: resolver(z.array(SubscriptionReportSchema)) },
          },
          description: 'Requested report templates',
        },
      },
      summary: 'List report templates',
      tags: ['Reports'],
    }),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
    validator('param', z.object({ reportName: z.string().nullable() })),
    validator(
      'query',
      z.object({
        email: z.string().default('receiver@email.com').exactOptional(),
        beginDate: z.string().default('2022-09-01').exactOptional(),
        endDate: z.string().default('2022-10-01').exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
      z.object({ reportName: z.string().nullable(), documentId: z.string().nullable() }),
    ),
    validator(
      'header',
      z.object({
        'content-type': z.string().meta({ examples: ['application/json'] }),
        accept: z.string().meta({ examples: ['application/json'] }),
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
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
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
      z.object({
        'content-type': z.string().default('application/json'),
        accept: z.string().default('application/json'),
      }),
    ),
    validator('json', SettingsSchema),
    (c) => { throw new Error('Not implemented') },
  )
