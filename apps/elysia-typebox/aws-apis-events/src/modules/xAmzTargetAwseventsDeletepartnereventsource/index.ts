import { Elysia, t } from 'elysia'
import {
  AccountIdSchema,
  ConcurrentModificationExceptionSchema,
  DeletePartnerEventSourceRequestSchema,
  EventSourceNameSchema,
  InternalExceptionSchema,
  OperationDisabledExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsDeletepartnereventsourceModel } from './model'

export const xAmzTargetAwseventsDeletepartnereventsource = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeletePartnerEventSourceRequest: DeletePartnerEventSourceRequestSchema,
    EventSourceName: EventSourceNameSchema,
    InternalException: InternalExceptionSchema,
    OperationDisabledException: OperationDisabledExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.DeletePartnerEventSource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsDeletepartnereventsourceModel.DeletePartnerEventSourceHeaders,
    body: 'DeletePartnerEventSourceRequest',
    response: {
      200: t.Void(),
      480: 'InternalException',
      481: 'ConcurrentModificationException',
      482: 'OperationDisabledException',
    },
    detail: {
      tags: [],
      description:
        '<p>This operation is used by SaaS partners to delete a partner event source. This operation is not used by Amazon Web Services customers.</p> <p>When you delete an event source, the status of the corresponding partner event bus in the Amazon Web Services customer account becomes DELETED.</p> <p/>',
      operationId: 'DeletePartnerEventSource',
    },
  })
