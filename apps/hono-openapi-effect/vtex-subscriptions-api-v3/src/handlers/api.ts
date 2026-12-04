import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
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
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SubscriptionCycleResponseSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SubscriptionCycleResponseSchema)),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SubscriptionCycleResponseSchema)),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          beginDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
          endDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
          subscriptionId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          customerEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
          status: Schema.optionalKey(Schema.NullOr(Schema.String)),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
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
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionCycleResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionCycleResponseSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionCycleResponseSchema)),
            },
          },
          description: 'OK',
        },
      },
      summary: 'Get cycle details',
      tags: ['Cycles'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ cycleId: Schema.NullOr(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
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
      Schema.toStandardSchemaV1(Schema.Struct({ cycleId: Schema.NullOr(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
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
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SubscriptionGroupResponseSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SubscriptionGroupResponseSchema)),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(SubscriptionGroupResponseSchema)),
              ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          customerEmail: Schema.optionalKey(Schema.NullOr(Schema.String)),
          status: Schema.optionalKey(Schema.NullOr(Schema.String)),
          addressId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          paymentId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          planId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          nextPurchaseDate: Schema.optionalKey(Schema.NullOr(Schema.String)),
          originalOrderId: Schema.optionalKey(Schema.NullOr(Schema.String)),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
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
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
          },
          description: 'Subscription created',
        },
      },
      summary: 'Create subscription',
      tags: ['Subscriptions'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionGroupRequestSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SimulateResponseVOSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SimulateResponseVOSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(SimulateResponseVOSchema)) },
          },
          description: 'Simulation result',
        },
      },
      summary: 'Calculate the current prices for the provided subscription template',
      tags: ['Subscriptions'],
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionGroupRequestSchema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
          },
          description: 'Requested subscription',
        },
      },
      summary: 'Get subscription details',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.NullOr(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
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
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
          },
          description: 'Subscription successfully updated',
        },
      },
      summary: 'Update subscription',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.String.annotate({ jsonSchemaExamples: ['4002961'] }) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionUpdateRequestV3Schema)),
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
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
          },
          description: 'Subscription successfully updated',
        },
      },
      summary: 'Add item to subscription',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.NullOr(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(SubscriptionThinItemRequestSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.NullOr(Schema.String), itemId: Schema.NullOr(Schema.String) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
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
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(SubscriptionGroupResponseSchema)),
            },
          },
          description: 'Subscription updated',
        },
      },
      summary: 'Edit items on a subscription.',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ id: Schema.NullOr(Schema.String), itemId: Schema.NullOr(Schema.String) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateItemInputSchema)),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SimulateResponseVOSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(SimulateResponseVOSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(SimulateResponseVOSchema)) },
          },
          description: 'Simulation result',
        },
      },
      summary: 'Calculate the current prices for a specific subscription',
      tags: ['Subscriptions'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.NullOr(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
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
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      attachmentNames: Schema.optionalKey(
                        Schema.Array(Schema.String).annotate({ description: 'Attachment names.' }),
                      ),
                      body: Schema.optionalKey(
                        Schema.String.annotate({
                          description: "HTML content of the message's body.",
                        }),
                      ),
                      date: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Date of message.' }),
                      ),
                      firstWords: Schema.optionalKey(
                        Schema.String.annotate({ description: 'First words of the message text.' }),
                      ),
                      from: Schema.optionalKey(
                        Schema.Struct({
                          aliasMaskType: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Alias mask type.' }),
                          ),
                          conversationRelatedTo: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'ID of the subscription related to the message.',
                            }),
                          ),
                          conversationSubject: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Subject of conversation.' }),
                          ),
                          email: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Email address.' }),
                          ),
                          emailAlias: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Email alias.' }),
                          ),
                          name: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Name.' }),
                          ),
                          role: Schema.optionalKey(
                            Schema.String.annotate({ description: 'Role.' }),
                          ),
                        }).annotate({ description: 'Information regarding the message sender.' }),
                      ),
                      hasAttachment: Schema.optionalKey(
                        Schema.Boolean.annotate({
                          description: 'Indicates whether the message has at least one attachment.',
                        }),
                      ),
                      id: Schema.optionalKey(Schema.String.annotate({ description: 'Message ID' })),
                      subject: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Message subject.' }),
                      ),
                      to: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            aliasMaskType: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Alias mask type.' }),
                            ),
                            conversationRelatedTo: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'ID of the subscription related to the message.',
                              }),
                            ),
                            conversationSubject: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Subject of conversation.' }),
                            ),
                            email: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Email address.' }),
                            ),
                            emailAlias: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Email alias.' }),
                            ),
                            name: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Name.' }),
                            ),
                            role: Schema.optionalKey(
                              Schema.String.annotate({ description: 'Role.' }),
                            ),
                          }),
                        ).annotate({ description: 'Information regarding the message receivers.' }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subscriptionId: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('123456789abc')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(StorePlanSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(StorePlanSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(StorePlanSchema))),
            },
          },
          description: 'Requested plans',
        },
      },
      summary: 'List plans',
      tags: ['Plans'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          periodicity: Schema.optionalKey(Schema.NullOr(Schema.String)),
          interval: Schema.optionalKey(Schema.NullOr(Schema.String)),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(15))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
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
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StorePlanSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(StorePlanSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(StorePlanSchema)) },
          },
          description: 'Requested plan',
        },
      },
      summary: 'Get plan details',
      tags: ['Plans'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.NullOr(Schema.String) })),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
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
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SubscriptionReportSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SubscriptionReportSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(SubscriptionReportSchema))),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportResponseSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ReportResponseSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ReportResponseSchema)) },
          },
          description: 'Requested report',
        },
      },
      summary: 'Generate report',
      tags: ['Reports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ reportName: Schema.NullOr(Schema.String) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          email: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('receiver@email.com')),
          ),
          beginDate: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('2022-09-01')),
          ),
          endDate: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('2022-10-01'))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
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
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ReportResponseSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ReportResponseSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ReportResponseSchema)) },
          },
          description: 'Requested report document',
        },
      },
      summary: 'Get report document details',
      tags: ['Reports'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          reportName: Schema.NullOr(Schema.String),
          documentId: Schema.NullOr(Schema.String),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
          accept: Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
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
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SettingsSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Get Subscription Settings',
      tags: ['Settings'],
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
  .post(
    '/api/rns/settings',
    describeRoute({
      deprecated: false,
      description: 'Edits Subscriptions settings in your store.',
      operationId: 'EditSettings',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(SettingsSchema)) },
          },
          description: 'OK',
        },
      },
      summary: 'Edit Subscriptions settings',
      tags: ['Settings'],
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
    validator('json', Schema.toStandardSchemaV1(SettingsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
