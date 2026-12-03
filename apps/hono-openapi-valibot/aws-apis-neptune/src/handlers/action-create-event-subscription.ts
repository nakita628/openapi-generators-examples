import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SourceNotFoundFaultSchema,
  TagSchema,
  StringSchema,
  CreateEventSubscriptionResultSchema,
  EventSubscriptionQuotaExceededFaultSchema,
  SubscriptionAlreadyExistFaultSchema,
  SNSInvalidTopicFaultSchema,
  SNSNoAuthorizationFaultSchema,
  SNSTopicArnNotFoundFaultSchema,
  SubscriptionCategoryNotFoundFaultSchema,
} from '../components'

export const actionCreateEventSubscriptionHandler = new Hono()
  .get(
    '/#Action=CreateEventSubscription',
    describeRoute({
      operationId: 'GET_CreateEventSubscription',
      description:
        '<p>Creates an event notification subscription. This action requires a topic ARN (Amazon Resource Name) created by either the Neptune console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console.</p> <p>You can specify the type of source (SourceType) you want to be notified of, provide a list of Neptune sources (SourceIds) that triggers the events, and provide a list of event categories (EventCategories) for events you want to be notified of. For example, you can specify SourceType = db-instance, SourceIds = mydbinstance1, mydbinstance2 and EventCategories = Availability, Backup.</p> <p>If you specify both the SourceType and SourceIds, such as SourceType = db-instance and SourceIdentifier = myDBInstance1, you are notified of all the db-instance events for the specified source. If you specify a SourceType but do not specify a SourceIdentifier, you receive notice of the events for that source type for all your Neptune sources. If you do not specify either the SourceType nor the SourceIdentifier, you are notified of events generated from all Neptune sources belonging to your customer account.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateEventSubscriptionResultSchema) } },
        },
        '480': {
          description: 'EventSubscriptionQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(EventSubscriptionQuotaExceededFaultSchema) } },
        },
        '481': {
          description: 'SubscriptionAlreadyExistFault',
          content: { 'text/xml': { schema: resolver(SubscriptionAlreadyExistFaultSchema) } },
        },
        '482': {
          description: 'SNSInvalidTopicFault',
          content: { 'text/xml': { schema: resolver(SNSInvalidTopicFaultSchema) } },
        },
        '483': {
          description: 'SNSNoAuthorizationFault',
          content: { 'text/xml': { schema: resolver(SNSNoAuthorizationFaultSchema) } },
        },
        '484': {
          description: 'SNSTopicArnNotFoundFault',
          content: { 'text/xml': { schema: resolver(SNSTopicArnNotFoundFaultSchema) } },
        },
        '485': {
          description: 'SubscriptionCategoryNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionCategoryNotFoundFaultSchema) } },
        },
        '486': {
          description: 'SourceNotFoundFault',
          content: { 'text/xml': { schema: resolver(SourceNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        SubscriptionName: v.string(),
        SnsTopicArn: v.string(),
        SourceType: v.optional(v.string()),
        EventCategories: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        SourceIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Enabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        Tags: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([TagSchema, v.any()])),
          ),
        ),
        Action: v.literal('CreateEventSubscription'),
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
    '/#Action=CreateEventSubscription',
    describeRoute({
      operationId: 'POST_CreateEventSubscription',
      description:
        '<p>Creates an event notification subscription. This action requires a topic ARN (Amazon Resource Name) created by either the Neptune console, the SNS console, or the SNS API. To obtain an ARN with SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console.</p> <p>You can specify the type of source (SourceType) you want to be notified of, provide a list of Neptune sources (SourceIds) that triggers the events, and provide a list of event categories (EventCategories) for events you want to be notified of. For example, you can specify SourceType = db-instance, SourceIds = mydbinstance1, mydbinstance2 and EventCategories = Availability, Backup.</p> <p>If you specify both the SourceType and SourceIds, such as SourceType = db-instance and SourceIdentifier = myDBInstance1, you are notified of all the db-instance events for the specified source. If you specify a SourceType but do not specify a SourceIdentifier, you receive notice of the events for that source type for all your Neptune sources. If you do not specify either the SourceType nor the SourceIdentifier, you are notified of events generated from all Neptune sources belonging to your customer account.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CreateEventSubscriptionResultSchema) } },
        },
        '480': {
          description: 'EventSubscriptionQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(EventSubscriptionQuotaExceededFaultSchema) } },
        },
        '481': {
          description: 'SubscriptionAlreadyExistFault',
          content: { 'text/xml': { schema: resolver(SubscriptionAlreadyExistFaultSchema) } },
        },
        '482': {
          description: 'SNSInvalidTopicFault',
          content: { 'text/xml': { schema: resolver(SNSInvalidTopicFaultSchema) } },
        },
        '483': {
          description: 'SNSNoAuthorizationFault',
          content: { 'text/xml': { schema: resolver(SNSNoAuthorizationFaultSchema) } },
        },
        '484': {
          description: 'SNSTopicArnNotFoundFault',
          content: { 'text/xml': { schema: resolver(SNSTopicArnNotFoundFaultSchema) } },
        },
        '485': {
          description: 'SubscriptionCategoryNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionCategoryNotFoundFaultSchema) } },
        },
        '486': {
          description: 'SourceNotFoundFault',
          content: { 'text/xml': { schema: resolver(SourceNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateEventSubscription'), Version: v.literal('2014-10-31') }),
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
