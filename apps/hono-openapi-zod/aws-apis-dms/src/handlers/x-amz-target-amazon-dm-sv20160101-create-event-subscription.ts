import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
          'application/json': { schema: resolver(CreateEventSubscriptionResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceQuotaExceededFault',
        content: { 'application/json': { schema: resolver(ResourceQuotaExceededFaultSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundFault',
        content: { 'application/json': { schema: resolver(ResourceNotFoundFaultSchema) } },
      },
      '482': {
        description: 'ResourceAlreadyExistsFault',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsFaultSchema) } },
      },
      '483': {
        description: 'SNSInvalidTopicFault',
        content: { 'application/json': { schema: resolver(SNSInvalidTopicFaultSchema) } },
      },
      '484': {
        description: 'SNSNoAuthorizationFault',
        content: { 'application/json': { schema: resolver(SNSNoAuthorizationFaultSchema) } },
      },
      '485': {
        description: 'KMSAccessDeniedFault',
        content: { 'application/json': { schema: resolver(KMSAccessDeniedFaultSchema) } },
      },
      '486': {
        description: 'KMSDisabledFault',
        content: { 'application/json': { schema: resolver(KMSDisabledFaultSchema) } },
      },
      '487': {
        description: 'KMSInvalidStateFault',
        content: { 'application/json': { schema: resolver(KMSInvalidStateFaultSchema) } },
      },
      '488': {
        description: 'KMSNotFoundFault',
        content: { 'application/json': { schema: resolver(KMSNotFoundFaultSchema) } },
      },
      '489': {
        description: 'KMSThrottlingFault',
        content: { 'application/json': { schema: resolver(KMSThrottlingFaultSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonDMSv20160101.CreateEventSubscription'),
    }),
  ),
  validator('json', CreateEventSubscriptionMessageSchema),
  (c) => { throw new Error('Not implemented') },
)
