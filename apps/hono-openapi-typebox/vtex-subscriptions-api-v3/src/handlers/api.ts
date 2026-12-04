import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

export const apiHandler = new Hono()
  .get(
    '/api/rns/pub/cycles',
    describeRoute({
      description: 'List cycles filtering by some arguments.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionCycleResponseSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionCycleResponseSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionCycleResponseSchema))),
            },
          },
          description: 'OK',
        },
      },
      summary: 'List cycles',
      tags: ['Cycles'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          beginDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          endDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          subscriptionId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          customerEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '15' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionCycleResponseSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(SubscriptionCycleResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(SubscriptionCycleResponseSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get cycle details',
      tags: ['Cycles'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ cycleId: Type.Union([Type.String(), Type.Null()]) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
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
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ cycleId: Type.Union([Type.String(), Type.Null()]) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionGroupResponseSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionGroupResponseSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionGroupResponseSchema))),
            },
          },
          description: 'Requested subscriptions',
        },
      },
      summary: 'List subscriptions',
      tags: ['Subscriptions'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          customerEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          status: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          addressId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          paymentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          planId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          nextPurchaseDate: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          originalOrderId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '15' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)) },
          },
          description: 'Subscription created',
        },
      },
      summary: 'Create subscription',
      tags: ['Subscriptions'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionGroupRequestSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SimulateResponseVOSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SimulateResponseVOSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(SimulateResponseVOSchema)) },
          },
          description: 'Simulation result',
        },
      },
      summary: 'Calculate the current prices for the provided subscription template',
      tags: ['Subscriptions'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionGroupRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/rns/pub/subscriptions/:id',
    describeRoute({
      description: 'Retrieve a specific subscription by its ID.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)) },
          },
          description: 'Requested subscription',
        },
      },
      summary: 'Get subscription details',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.Union([Type.String(), Type.Null()]) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)) },
          },
          description: 'Subscription successfully updated',
        },
      },
      summary: 'Update subscription',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.String({ examples: ['4002961'] }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionUpdateRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/rns/pub/subscriptions/:id/items',
    describeRoute({
      description: 'Add a new item to a given subscription.',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)) },
          },
          description: 'Subscription successfully updated',
        },
      },
      summary: 'Add item to subscription',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.Union([Type.String(), Type.Null()]) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SubscriptionThinItemRequestSchema)),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([Type.String(), Type.Null()]),
          itemId: Type.Union([Type.String(), Type.Null()]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(SubscriptionGroupResponseSchema)) },
          },
          description: 'Subscription updated',
        },
      },
      summary: 'Edit items on a subscription.',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Union([Type.String(), Type.Null()]),
          itemId: Type.Union([Type.String(), Type.Null()]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateItemInputSchema)),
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
            'application/json': { schema: resolver(toStandardSchemaV1(SimulateResponseVOSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(SimulateResponseVOSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(SimulateResponseVOSchema)) },
          },
          description: 'Simulation result',
        },
      },
      summary: 'Calculate the current prices for a specific subscription',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.Union([Type.String(), Type.Null()]) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      attachmentNames: Type.Optional(
                        Type.Array(Type.String(), { description: 'Attachment names.' }),
                      ),
                      body: Type.Optional(
                        Type.String({ description: "HTML content of the message's body." }),
                      ),
                      date: Type.Optional(Type.String({ description: 'Date of message.' })),
                      firstWords: Type.Optional(
                        Type.String({ description: 'First words of the message text.' }),
                      ),
                      from: Type.Optional(
                        Type.Object(
                          {
                            aliasMaskType: Type.Optional(
                              Type.String({ description: 'Alias mask type.' }),
                            ),
                            conversationRelatedTo: Type.Optional(
                              Type.String({
                                description: 'ID of the subscription related to the message.',
                              }),
                            ),
                            conversationSubject: Type.Optional(
                              Type.String({ description: 'Subject of conversation.' }),
                            ),
                            email: Type.Optional(Type.String({ description: 'Email address.' })),
                            emailAlias: Type.Optional(Type.String({ description: 'Email alias.' })),
                            name: Type.Optional(Type.String({ description: 'Name.' })),
                            role: Type.Optional(Type.String({ description: 'Role.' })),
                          },
                          { description: 'Information regarding the message sender.' },
                        ),
                      ),
                      hasAttachment: Type.Optional(
                        Type.Boolean({
                          description: 'Indicates whether the message has at least one attachment.',
                        }),
                      ),
                      id: Type.Optional(Type.String({ description: 'Message ID' })),
                      subject: Type.Optional(Type.String({ description: 'Message subject.' })),
                      to: Type.Optional(
                        Type.Array(
                          Type.Object({
                            aliasMaskType: Type.Optional(
                              Type.String({ description: 'Alias mask type.' }),
                            ),
                            conversationRelatedTo: Type.Optional(
                              Type.String({
                                description: 'ID of the subscription related to the message.',
                              }),
                            ),
                            conversationSubject: Type.Optional(
                              Type.String({ description: 'Subject of conversation.' }),
                            ),
                            email: Type.Optional(Type.String({ description: 'Email address.' })),
                            emailAlias: Type.Optional(Type.String({ description: 'Email alias.' })),
                            name: Type.Optional(Type.String({ description: 'Name.' })),
                            role: Type.Optional(Type.String({ description: 'Role.' })),
                          }),
                          { description: 'Information regarding the message receivers.' },
                        ),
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
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ subscriptionId: Type.Optional(Type.String({ default: '123456789abc' })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(StorePlanSchema))),
            },
            'text/json': { schema: resolver(toStandardSchemaV1(Type.Array(StorePlanSchema))) },
            'text/plain': { schema: resolver(toStandardSchemaV1(Type.Array(StorePlanSchema))) },
          },
          description: 'Requested plans',
        },
      },
      summary: 'List plans',
      tags: ['Plans'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          periodicity: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          interval: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          size: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '15' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= -2147483648,
                  () => 'must be >= -2147483648',
                ),
                (value) => Number(value) <= 2147483647,
                () => 'must be <= 2147483647',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(StorePlanSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(StorePlanSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(StorePlanSchema)) },
          },
          description: 'Requested plan',
        },
      },
      summary: 'Get plan details',
      tags: ['Plans'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ id: Type.Union([Type.String(), Type.Null()]) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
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
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionReportSchema))),
            },
            'text/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionReportSchema))),
            },
            'text/plain': {
              schema: resolver(toStandardSchemaV1(Type.Array(SubscriptionReportSchema))),
            },
          },
          description: 'Requested report templates',
        },
      },
      summary: 'List report templates',
      tags: ['Reports'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ReportResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ReportResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ReportResponseSchema)) },
          },
          description: 'Requested report',
        },
      },
      summary: 'Generate report',
      tags: ['Reports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ reportName: Type.Union([Type.String(), Type.Null()]) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          email: Type.Optional(Type.String({ default: 'receiver@email.com' })),
          beginDate: Type.Optional(Type.String({ default: '2022-09-01' })),
          endDate: Type.Optional(Type.String({ default: '2022-10-01' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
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
            'application/json': { schema: resolver(toStandardSchemaV1(ReportResponseSchema)) },
            'text/json': { schema: resolver(toStandardSchemaV1(ReportResponseSchema)) },
            'text/plain': { schema: resolver(toStandardSchemaV1(ReportResponseSchema)) },
          },
          description: 'Requested report document',
        },
      },
      summary: 'Get report document details',
      tags: ['Reports'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          reportName: Type.Union([Type.String(), Type.Null()]),
          documentId: Type.Union([Type.String(), Type.Null()]),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.String({ examples: ['application/json'] }),
          accept: Type.String({ examples: ['application/json'] }),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SettingsSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Get Subscription Settings',
      tags: ['Settings'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(SettingsSchema)) } },
          description: 'OK',
        },
      },
      summary: 'Edit Subscriptions settings',
      tags: ['Settings'],
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'content-type': Type.Optional(Type.String({ default: 'application/json' })),
          accept: Type.Optional(Type.String({ default: 'application/json' })),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(SettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
