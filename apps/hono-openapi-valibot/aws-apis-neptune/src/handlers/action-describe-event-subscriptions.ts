import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SubscriptionNotFoundFaultSchema,
  StringSchema,
  EventSubscriptionsMessageSchema,
} from '../components'

export const actionDescribeEventSubscriptionsHandler = new Hono()
  .get(
    '/#Action=DescribeEventSubscriptions',
    describeRoute({
      operationId: 'GET_DescribeEventSubscriptions',
      description:
        '<p>Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status.</p> <p>If you specify a SubscriptionName, lists the description for that subscription.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EventSubscriptionsMessageSchema) } },
        },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        SubscriptionName: v.optional(v.string()),
        Filters: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.intersect([
                v.pipe(
                  v.object({
                    Name: v.intersect([
                      StringSchema,
                      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                    ]),
                    Values: v.intersect([
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.intersect([StringSchema, v.any()])),
                      ),
                      v.pipe(v.any(), v.description('This parameter is not currently supported.')),
                    ]),
                  }),
                  v.description('This type is not currently supported.'),
                ),
                v.any(),
              ]),
            ),
          ),
        ),
        MaxRecords: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeEventSubscriptions'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeEventSubscriptions',
    describeRoute({
      operationId: 'POST_DescribeEventSubscriptions',
      description:
        '<p>Lists all the subscription descriptions for a customer account. The description for a subscription includes SubscriptionName, SNSTopicARN, CustomerID, SourceType, SourceID, CreationTime, and Status.</p> <p>If you specify a SubscriptionName, lists the description for that subscription.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(EventSubscriptionsMessageSchema) } },
        },
        '480': {
          description: 'SubscriptionNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        MaxRecords: v.optional(v.string()),
        Marker: v.optional(v.string()),
        Action: v.literal('DescribeEventSubscriptions'),
        Version: v.literal('2014-10-31'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
