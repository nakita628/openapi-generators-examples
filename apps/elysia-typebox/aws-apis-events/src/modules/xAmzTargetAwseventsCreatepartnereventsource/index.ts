import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  ConcurrentModificationExceptionSchema,
  CreatePartnerEventSourceRequestSchema,
  CreatePartnerEventSourceResponseSchema,
  EventSourceNameSchema,
  InternalExceptionSchema,
  LimitExceededExceptionSchema,
  OperationDisabledExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsCreatepartnereventsourceModel } from './model'

export const xAmzTargetAwseventsCreatepartnereventsource = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    CreatePartnerEventSourceRequest: CreatePartnerEventSourceRequestSchema,
    CreatePartnerEventSourceResponse: CreatePartnerEventSourceResponseSchema,
    EventSourceName: EventSourceNameSchema,
    InternalException: InternalExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    OperationDisabledException: OperationDisabledExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.CreatePartnerEventSource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsCreatepartnereventsourceModel.CreatePartnerEventSourceHeaders,
    body: 'CreatePartnerEventSourceRequest',
    response: {
      200: 'CreatePartnerEventSourceResponse',
      480: 'ResourceAlreadyExistsException',
      481: 'InternalException',
      482: 'ConcurrentModificationException',
      483: 'LimitExceededException',
      484: 'OperationDisabledException',
    },
    detail: {
      tags: [],
      description:
        "<p>Called by an SaaS partner to create a partner event source. This operation is not used by Amazon Web Services customers.</p> <p>Each partner event source can be used by one Amazon Web Services account to create a matching partner event bus in that Amazon Web Services account. A SaaS partner must create one partner event source for each Amazon Web Services account that wants to receive those event types. </p> <p>A partner event source creates events based on resources within the SaaS partner's service or application.</p> <p>An Amazon Web Services account that creates a partner event bus that matches the partner event source can use that event bus to receive events from the partner, and then process them using Amazon Web Services Events rules and targets.</p> <p>Partner event source names follow this format:</p> <p> <code> <i>partner_name</i>/<i>event_namespace</i>/<i>event_name</i> </code> </p> <p> <i>partner_name</i> is determined during partner registration and identifies the partner to Amazon Web Services customers. <i>event_namespace</i> is determined by the partner and is a way for the partner to categorize their events. <i>event_name</i> is determined by the partner, and should uniquely identify an event-generating resource within the partner system. The combination of <i>event_namespace</i> and <i>event_name</i> should help Amazon Web Services customers decide whether to create an event bus to receive these events.</p>",
      operationId: 'CreatePartnerEventSource',
    },
  })
