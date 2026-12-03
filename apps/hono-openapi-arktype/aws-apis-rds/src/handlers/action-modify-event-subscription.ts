import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
        '<p>Modifies an existing RDS event notification subscription. You can\'t modify the source identifiers using this call. To change source identifiers for a subscription, use the <code>AddSourceIdentifierToSubscription</code> and <code>RemoveSourceIdentifierFromSubscription</code> calls.</p> <p>You can see a list of the event categories for a given source type (<code>SourceType</code>) in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.html">Events</a> in the <i>Amazon RDS User Guide</i> or by using the <code>DescribeEventCategories</code> operation.</p>',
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
      type({
        SubscriptionName: 'string',
        'SnsTopicArn?': 'string',
        'SourceType?': 'string',
        'EventCategories?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type(StringSchema).and('unknown')).array(),
        ),
        'Enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'ModifyEventSubscription'",
        Version: "'2014-10-31'",
      }),
    ),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=ModifyEventSubscription',
    describeRoute({
      operationId: 'POST_ModifyEventSubscription',
      description:
        '<p>Modifies an existing RDS event notification subscription. You can\'t modify the source identifiers using this call. To change source identifiers for a subscription, use the <code>AddSourceIdentifierToSubscription</code> and <code>RemoveSourceIdentifierFromSubscription</code> calls.</p> <p>You can see a list of the event categories for a given source type (<code>SourceType</code>) in <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_Events.html">Events</a> in the <i>Amazon RDS User Guide</i> or by using the <code>DescribeEventCategories</code> operation.</p>',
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
    validator('query', type({ Action: "'ModifyEventSubscription'", Version: "'2014-10-31'" })),
    validator(
      'header',
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
