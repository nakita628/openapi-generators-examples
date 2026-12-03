import { Elysia } from 'elysia'
import {
  CustomerIdSchema,
  DeleteWorkerBlockRequestSchema,
  DeleteWorkerBlockResponseSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117DeleteworkerblockModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Deleteworkerblock = new Elysia()
  .model({
    CustomerId: CustomerIdSchema,
    DeleteWorkerBlockRequest: DeleteWorkerBlockRequestSchema,
    DeleteWorkerBlockResponse: DeleteWorkerBlockResponseSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.DeleteWorkerBlock',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117DeleteworkerblockModel.DeleteWorkerBlockHeaders,
      body: 'DeleteWorkerBlockRequest',
      response: { 200: 'DeleteWorkerBlockResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          'The <code>DeleteWorkerBlock</code> operation allows you to reinstate a blocked Worker to work on your HITs. This operation reverses the effects of the CreateWorkerBlock operation. You need the Worker ID to use this operation. If the Worker ID is missing or invalid, this operation fails and returns the message “WorkerId is invalid.” If the specified Worker is not blocked, this operation returns successfully.',
        operationId: 'DeleteWorkerBlock',
      },
    },
  )
