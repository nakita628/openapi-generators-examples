import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SubscriptionNotFoundFaultSchema,
  StringSchema,
  EventSubscriptionQuotaExceededFaultSchema,
  SNSInvalidTopicFaultSchema,
  SNSNoAuthorizationFaultSchema,
  SNSTopicArnNotFoundFaultSchema,
  SubscriptionCategoryNotFoundFaultSchema,
  ModifyEventSubscriptionResultSchema,
} from '../components'

export const actionModifyEventSubscriptionHandler = new Hono()
  .get(
    '/#Action=ModifyEventSubscription',
    describeRoute({
      operationId: 'GET_ModifyEventSubscription',
      description:
        "<p>Modifies an existing event notification subscription. Note that you can't modify the source identifiers using this call; to change source identifiers for a subscription, use the <a>AddSourceIdentifierToSubscription</a> and <a>RemoveSourceIdentifierFromSubscription</a> calls.</p> <p>You can see a list of the event categories for a given SourceType by using the <b>DescribeEventCategories</b> action.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyEventSubscriptionResultSchema) } },
        },
        '480': {
          description: 'EventSubscriptionQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(EventSubscriptionQuotaExceededFaultSchema) } },
        },
        '481': {
          description: 'SubscriptionNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionNotFoundFaultSchema) } },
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
      },
    }),
    validator(
      'query',
      v.object({
        SubscriptionName: v.string(),
        SnsTopicArn: v.optional(v.string()),
        SourceType: v.optional(v.string()),
        EventCategories: v.optional(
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
        Action: v.literal('ModifyEventSubscription'),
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
    '/#Action=ModifyEventSubscription',
    describeRoute({
      operationId: 'POST_ModifyEventSubscription',
      description:
        "<p>Modifies an existing event notification subscription. Note that you can't modify the source identifiers using this call; to change source identifiers for a subscription, use the <a>AddSourceIdentifierToSubscription</a> and <a>RemoveSourceIdentifierFromSubscription</a> calls.</p> <p>You can see a list of the event categories for a given SourceType by using the <b>DescribeEventCategories</b> action.</p>",
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(ModifyEventSubscriptionResultSchema) } },
        },
        '480': {
          description: 'EventSubscriptionQuotaExceededFault',
          content: { 'text/xml': { schema: resolver(EventSubscriptionQuotaExceededFaultSchema) } },
        },
        '481': {
          description: 'SubscriptionNotFoundFault',
          content: { 'text/xml': { schema: resolver(SubscriptionNotFoundFaultSchema) } },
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
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('ModifyEventSubscription'), Version: v.literal('2014-10-31') }),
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
