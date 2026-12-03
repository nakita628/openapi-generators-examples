import { Elysia } from 'elysia'
import {
  InternalExceptionSchema,
  LimitMax100Schema,
  ListPartnerEventSourcesRequestSchema,
  ListPartnerEventSourcesResponseSchema,
  NextTokenSchema,
  OperationDisabledExceptionSchema,
  PartnerEventSourceSchema,
  PartnerEventSourceListSchema,
  PartnerEventSourceNamePrefixSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsListpartnereventsourcesModel } from './model'

export const xAmzTargetAwseventsListpartnereventsources = new Elysia()
  .model({
    InternalException: InternalExceptionSchema,
    LimitMax100: LimitMax100Schema,
    ListPartnerEventSourcesRequest: ListPartnerEventSourcesRequestSchema,
    ListPartnerEventSourcesResponse: ListPartnerEventSourcesResponseSchema,
    NextToken: NextTokenSchema,
    OperationDisabledException: OperationDisabledExceptionSchema,
    PartnerEventSource: PartnerEventSourceSchema,
    PartnerEventSourceList: PartnerEventSourceListSchema,
    PartnerEventSourceNamePrefix: PartnerEventSourceNamePrefixSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.ListPartnerEventSources', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsListpartnereventsourcesModel.ListPartnerEventSourcesHeaders,
    body: 'ListPartnerEventSourcesRequest',
    response: {
      200: 'ListPartnerEventSourcesResponse',
      480: 'InternalException',
      481: 'OperationDisabledException',
    },
    detail: {
      tags: [],
      description:
        'An SaaS partner can use this operation to list all the partner event source names that they have created. This operation is not used by Amazon Web Services customers.',
      operationId: 'ListPartnerEventSources',
    },
  })
