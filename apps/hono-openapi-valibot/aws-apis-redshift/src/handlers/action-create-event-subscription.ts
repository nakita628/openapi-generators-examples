import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  StringSchema,
  TagSchema,
  TagLimitExceededFaultSchema,
  InvalidTagFaultSchema,
  CreateEventSubscriptionResultSchema,
  EventSubscriptionQuotaExceededFaultSchema,
  SubscriptionAlreadyExistFaultSchema,
  SNSInvalidTopicFaultSchema,
  SNSNoAuthorizationFaultSchema,
  SNSTopicArnNotFoundFaultSchema,
  SubscriptionEventIdNotFoundFaultSchema,
  SubscriptionCategoryNotFoundFaultSchema,
  SubscriptionSeverityNotFoundFaultSchema,
  SourceNotFoundFaultSchema,
} from '../components'

export const actionCreateEventSubscriptionHandler = new Hono()
  .get(
    '/#Action=CreateEventSubscription',
    describeRoute({
      operationId: 'GET_CreateEventSubscription',
      description:
        '<p>Creates an Amazon Redshift event notification subscription. This action requires an ARN (Amazon Resource Name) of an Amazon SNS topic created by either the Amazon Redshift console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console.</p> <p>You can specify the source type, and lists of Amazon Redshift source IDs, event categories, and event severities. Notifications will be sent for all events you want that match those criteria. For example, you can specify source type = cluster, source ID = my-cluster-1 and mycluster2, event categories = Availability, Backup, and severity = ERROR. The subscription will only send notifications for those ERROR events in the Availability and Backup categories for the specified clusters.</p> <p>If you specify both the source type and source IDs, such as source type = cluster and source identifier = my-cluster-1, notifications will be sent for all the cluster events for my-cluster-1. If you specify a source type but do not specify a source identifier, you will receive notice of the events for the objects of that type in your Amazon Web Services account. If you do not specify either the SourceType nor the SourceIdentifier, you will be notified of events generated from all Amazon Redshift sources belonging to your Amazon Web Services account. You must specify a source type if you specify a source ID.</p>',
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
          description: 'SubscriptionEventIdNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionEventIdNotFoundFaultSchema) } },
        },
        '486': {
          description: 'SubscriptionCategoryNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionCategoryNotFoundFaultSchema) } },
        },
        '487': {
          description: 'SubscriptionSeverityNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionSeverityNotFoundFaultSchema) } },
        },
        '488': {
          description: 'SourceNotFoundFault',
          content: { 'text/xml': { schema: resolver(SourceNotFoundFaultSchema) } },
        },
        '489': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '490': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        SubscriptionName: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SnsTopicArn: v.pipe(v.string(), v.maxCodePoints(2147483647)),
        SourceType: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
        SourceIds: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        EventCategories: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.intersect([StringSchema, v.any()])),
          ),
        ),
        Severity: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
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
        Version: v.literal('2012-12-01'),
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
        '<p>Creates an Amazon Redshift event notification subscription. This action requires an ARN (Amazon Resource Name) of an Amazon SNS topic created by either the Amazon Redshift console, the Amazon SNS console, or the Amazon SNS API. To obtain an ARN with Amazon SNS, you must create a topic in Amazon SNS and subscribe to the topic. The ARN is displayed in the SNS console.</p> <p>You can specify the source type, and lists of Amazon Redshift source IDs, event categories, and event severities. Notifications will be sent for all events you want that match those criteria. For example, you can specify source type = cluster, source ID = my-cluster-1 and mycluster2, event categories = Availability, Backup, and severity = ERROR. The subscription will only send notifications for those ERROR events in the Availability and Backup categories for the specified clusters.</p> <p>If you specify both the source type and source IDs, such as source type = cluster and source identifier = my-cluster-1, notifications will be sent for all the cluster events for my-cluster-1. If you specify a source type but do not specify a source identifier, you will receive notice of the events for the objects of that type in your Amazon Web Services account. If you do not specify either the SourceType nor the SourceIdentifier, you will be notified of events generated from all Amazon Redshift sources belonging to your Amazon Web Services account. You must specify a source type if you specify a source ID.</p>',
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
          description: 'SubscriptionEventIdNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionEventIdNotFoundFaultSchema) } },
        },
        '486': {
          description: 'SubscriptionCategoryNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionCategoryNotFoundFaultSchema) } },
        },
        '487': {
          description: 'SubscriptionSeverityNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionSeverityNotFoundFaultSchema) } },
        },
        '488': {
          description: 'SourceNotFoundFault',
          content: { 'text/xml': { schema: resolver(SourceNotFoundFaultSchema) } },
        },
        '489': {
          description: 'TagLimitExceededFault',
          content: { 'text/xml': { schema: resolver(TagLimitExceededFaultSchema) } },
        },
        '490': {
          description: 'InvalidTagFault',
          content: { 'text/xml': { schema: resolver(InvalidTagFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('CreateEventSubscription'), Version: v.literal('2012-12-01') }),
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
