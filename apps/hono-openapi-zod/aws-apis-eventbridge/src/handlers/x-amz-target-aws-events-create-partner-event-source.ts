import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ConcurrentModificationExceptionSchema,
  InternalExceptionSchema,
  OperationDisabledExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  LimitExceededExceptionSchema,
  CreatePartnerEventSourceResponseSchema,
  CreatePartnerEventSourceRequestSchema,
} from '../components'

export const xAmzTargetAwsEventsCreatePartnerEventSourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSEvents.CreatePartnerEventSource',
  describeRoute({
    operationId: 'CreatePartnerEventSource',
    description:
      "<p>Called by an SaaS partner to create a partner event source. This operation is not used by Amazon Web Services customers.</p> <p>Each partner event source can be used by one Amazon Web Services account to create a matching partner event bus in that Amazon Web Services account. A SaaS partner must create one partner event source for each Amazon Web Services account that wants to receive those event types. </p> <p>A partner event source creates events based on resources within the SaaS partner's service or application.</p> <p>An Amazon Web Services account that creates a partner event bus that matches the partner event source can use that event bus to receive events from the partner, and then process them using Amazon Web Services Events rules and targets.</p> <p>Partner event source names follow this format:</p> <p> <code> <i>partner_name</i>/<i>event_namespace</i>/<i>event_name</i> </code> </p> <p> <i>partner_name</i> is determined during partner registration and identifies the partner to Amazon Web Services customers. <i>event_namespace</i> is determined by the partner and is a way for the partner to categorize their events. <i>event_name</i> is determined by the partner, and should uniquely identify an event-generating resource within the partner system. The combination of <i>event_namespace</i> and <i>event_name</i> should help Amazon Web Services customers decide whether to create an event bus to receive these events.</p>",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(CreatePartnerEventSourceResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceAlreadyExistsException',
        content: { 'application/json': { schema: resolver(ResourceAlreadyExistsExceptionSchema) } },
      },
      '481': {
        description: 'InternalException',
        content: { 'application/json': { schema: resolver(InternalExceptionSchema) } },
      },
      '482': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '483': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '484': {
        description: 'OperationDisabledException',
        content: { 'application/json': { schema: resolver(OperationDisabledExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSEvents.CreatePartnerEventSource'),
    }),
  ),
  validator('json', CreatePartnerEventSourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
