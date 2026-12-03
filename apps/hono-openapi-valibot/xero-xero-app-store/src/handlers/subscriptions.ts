import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SubscriptionSchema,
  ProblemDetailsSchema,
  UsageRecordSchema,
  UsageRecordsListSchema,
  CreateUsageRecordSchema,
  UpdateUsageRecordSchema,
} from '../components'

export const subscriptionsHandler = new Hono()
  .get(
    '/subscriptions/:subscriptionId',
    describeRoute({
      tags: ['AppStore'],
      operationId: 'getSubscription',
      summary: 'Retrieves a subscription for a given subscriptionId',
      responses: {
        '200': {
          description: 'Success - return response of unique Subscription object',
          content: {
            'application/json': {
              schema: resolver(SubscriptionSchema),
              example: {
                currentPeriodEnd: '2021-07-20T03:13:48',
                endDate: '2021-07-20T03:13:48',
                id: '01b5a6f4-8936-4bfa-b703-830702312b87',
                testMode: true,
                organisationId: 'fdc5be44-9b3e-4ebb-a0e9-11b9737f9a28',
                plans: [
                  {
                    id: 'f617dd59-462f-46a1-9519-1765fd38b160',
                    name: 'Small',
                    status: 'ACTIVE',
                    subscriptionItems: [
                      {
                        endDate: '2021-07-20T03:13:48',
                        id: 'c7336bf6-8a47-4f13-9fc0-82420e6922c8',
                        testMode: true,
                        price: {
                          amount: 50,
                          currency: 'AUD',
                          id: '31acefbe-bdb7-4329-84d6-51e9afd95327',
                        },
                        product: {
                          id: '56d66073-ff78-497b-a726-ca9d56fdafa3',
                          name: 'Small',
                          type: 'FIXED',
                        },
                        quantity: 1,
                        startDate: '2021-07-20T03:13:48',
                      },
                      {
                        endDate: '2021-07-20T03:13:48',
                        id: '1a25bc96-141a-4e42-a0fa-55ed51844da4',
                        testMode: true,
                        price: {
                          amount: 0.2,
                          currency: 'AUD',
                          id: '15c65048-1b48-4d9f-81c0-4e1cd3a4f49c',
                        },
                        product: {
                          id: 'e8d8ac02-01b3-47f7-8a22-99cfe9035cf7',
                          name: 'Texts',
                          type: 'METERED',
                          usageUnit: 'txt',
                        },
                      },
                    ],
                  },
                ],
                startDate: '2021-07-20T03:13:48',
                status: 'ACTIVE',
              },
            },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'When a failure occurs in the endpoint',
        },
      },
      security: [{ OAuth2: ['marketplace.billing'] }],
    }),
    validator(
      'param',
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/subscriptions/:subscriptionId/items/:subscriptionItemId/usage-records',
    describeRoute({
      tags: ['AppStore'],
      operationId: 'postUsageRecords',
      summary: 'Send metered usage belonging to this subscription and subscription item',
      responses: {
        '200': {
          description: 'Success - return response of the record submitted',
          content: {
            'application/json': {
              schema: resolver(UsageRecordSchema),
              example: {
                usageRecordId: '2a90f7d9-4c10-4a23-9c34-b47225167a48',
                subscriptionId: '391be708-878a-4741-acfb-c0bc9a165bdb',
                subscriptionItemId: 'b22b150f-a0db-447d-9117-d922110add64',
                productId: 'd2b133d9-95d8-4446-807a-ae7ebc7353f6',
                pricePerUnit: 0.1,
                quantity: 22,
                testMode: true,
                recordedAt: '2022-09-13T02:11:22',
              },
            },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'When a failure occurs in the endpoint',
        },
      },
      security: [{ OAuth2: ['marketplace.billing'] }],
    }),
    validator(
      'param',
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        subscriptionItemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    validator('json', CreateUsageRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/subscriptions/:subscriptionId/items/:subscriptionItemId/usage-records/:usageRecordId',
    describeRoute({
      tags: ['AppStore'],
      operationId: 'putUsageRecords',
      summary:
        'Update and existing metered usage belonging to this subscription and subscription item',
      responses: {
        '200': {
          description: 'Success - return response of the modified record',
          content: {
            'application/json': {
              schema: resolver(UsageRecordSchema),
              example: {
                usageRecordId: '2a90f7d9-4c10-4a23-9c34-b47225167a48',
                subscriptionId: '391be708-878a-4741-acfb-c0bc9a165bdb',
                subscriptionItemId: 'b22b150f-a0db-447d-9117-d922110add64',
                productId: 'd2b133d9-95d8-4446-807a-ae7ebc7353f6',
                pricePerUnit: 0.1,
                quantity: 22,
                testMode: true,
                recordedAt: '2022-09-13T02:11:22',
              },
            },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'When a failure occurs in the endpoint',
        },
      },
      security: [{ OAuth2: ['marketplace.billing'] }],
    }),
    validator(
      'param',
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        subscriptionItemId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        usageRecordId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('header', v.partial(v.object({ 'idempotency-key': v.string() }))),
    validator('json', UpdateUsageRecordSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/subscriptions/:subscriptionId/usage-records',
    describeRoute({
      tags: ['AppStore'],
      operationId: 'getUsageRecords',
      summary: 'Gets all usage records related to the subscription',
      responses: {
        '200': {
          description:
            'Success - return a list of all usage record submitted against this subscription for this subscription period',
          content: {
            'application/json': {
              schema: resolver(UsageRecordsListSchema),
              example: {
                usageRecords: [
                  {
                    usageRecordId: '206100d3-e18b-4c59-9372-e98e4367a73f',
                    subscriptionId: '7c7684cf-bbfa-4fa8-8f44-eba8d1acdc5d',
                    subscriptionItemId: '264f6fa2-65e6-48f4-8a92-57cde5499742',
                    productId: 'b040838b-f85e-4e7c-8dba-5a8501e5d312',
                    pricePerUnit: 2,
                    quantity: 12,
                    testMode: false,
                    recordedAt: '2022-01-01T00:00:00',
                  },
                  {
                    usageRecordId: '47d61dc9-3c99-4587-8d55-0985f47df4a6',
                    subscriptionId: '7c7684cf-bbfa-4fa8-8f44-eba8d1acdc5d',
                    subscriptionItemId: '264f6fa2-65e6-48f4-8a92-57cde5499742',
                    productId: 'ec8033e8-5e3c-4795-bfb4-bfb85fa4557e',
                    pricePerUnit: 5,
                    quantity: 2,
                    testMode: false,
                    recordedAt: '2022-01-01T00:00:00',
                  },
                ],
              },
            },
          },
        },
        '404': {
          content: { 'application/json': { schema: resolver(ProblemDetailsSchema) } },
          description: 'When a failure occurs in the endpoint',
        },
      },
      security: [{ OAuth2: ['marketplace.billing'] }],
    }),
    validator(
      'param',
      v.object({
        subscriptionId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
