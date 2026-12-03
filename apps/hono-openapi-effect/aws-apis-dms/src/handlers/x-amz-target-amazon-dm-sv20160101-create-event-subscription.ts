import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  ResourceNotFoundFaultSchema,
  ResourceAlreadyExistsFaultSchema,
  ResourceQuotaExceededFaultSchema,
  CreateEventSubscriptionResponseSchema,
  CreateEventSubscriptionMessageSchema,
  SNSInvalidTopicFaultSchema,
  SNSNoAuthorizationFaultSchema,
  KMSAccessDeniedFaultSchema,
  KMSDisabledFaultSchema,
  KMSInvalidStateFaultSchema,
  KMSNotFoundFaultSchema,
  KMSThrottlingFaultSchema,
} from '../components'

export const xAmzTargetAmazonDmSv20160101CreateEventSubscriptionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonDMSv20160101.CreateEventSubscription',
  describeRoute({
    operationId: 'CreateEventSubscription',
    description:
      '<p> Creates an DMS event notification subscription. </p> <p>You can specify the type of source (<code>SourceType</code>) you want to be notified of, provide a list of DMS source IDs (<code>SourceIds</code>) that triggers the events, and provide a list of event categories (<code>EventCategories</code>) for events you want to be notified of. If you specify both the <code>SourceType</code> and <code>SourceIds</code>, such as <code>SourceType = replication-instance</code> and <code>SourceIdentifier = my-replinstance</code>, you will be notified of all the replication instance events for the specified source. If you specify a <code>SourceType</code> but don\'t specify a <code>SourceIdentifier</code>, you receive notice of the events for that source type for all your DMS sources. If you don\'t specify either <code>SourceType</code> nor <code>SourceIdentifier</code>, you will be notified of events generated from all DMS sources belonging to your customer account.</p> <p>For more information about DMS events, see <a href="https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Events.html">Working with Events and Notifications</a> in the <i>Database Migration Service User Guide.</i> </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(CreateEventSubscriptionResponseSchema)),
          },
        },
      },
      '480': {
        description: 'ResourceQuotaExceededFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceQuotaExceededFaultSchema)),
          },
        },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceNotFoundFaultSchema)),
          },
        },
      },
      '482': {
        description: 'ResourceAlreadyExistsFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(ResourceAlreadyExistsFaultSchema)),
          },
        },
      },
      '483': {
        description: 'SNSInvalidTopicFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SNSInvalidTopicFaultSchema)),
          },
        },
      },
      '484': {
        description: 'SNSNoAuthorizationFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(SNSNoAuthorizationFaultSchema)),
          },
        },
      },
      '485': {
        description: 'KMSAccessDeniedFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSAccessDeniedFaultSchema)),
          },
        },
      },
      '486': {
        description: 'KMSDisabledFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSDisabledFaultSchema)),
          },
        },
      },
      '487': {
        description: 'KMSInvalidStateFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSInvalidStateFaultSchema)),
          },
        },
      },
      '488': {
        description: 'KMSNotFoundFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSNotFoundFaultSchema)),
          },
        },
      },
      '489': {
        description: 'KMSThrottlingFault',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(KMSThrottlingFaultSchema)),
          },
        },
      },
    },
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'x-amz-content-sha256': Schema.optionalKey(Schema.String),
        'x-amz-date': Schema.optionalKey(Schema.String),
        'x-amz-algorithm': Schema.optionalKey(Schema.String),
        'x-amz-credential': Schema.optionalKey(Schema.String),
        'x-amz-security-token': Schema.optionalKey(Schema.String),
        'x-amz-signature': Schema.optionalKey(Schema.String),
        'x-amz-signedheaders': Schema.optionalKey(Schema.String),
        'x-amz-target': Schema.Literal('AmazonDMSv20160101.CreateEventSubscription'),
      }),
    ),
  ),
  validator('json', Schema.toStandardSchemaV1(CreateEventSubscriptionMessageSchema)),
  (c) => { throw new Error('Not implemented') },
)
