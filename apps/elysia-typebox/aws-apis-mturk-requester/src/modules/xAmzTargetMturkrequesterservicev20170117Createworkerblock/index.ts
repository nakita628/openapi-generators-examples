import { Elysia } from 'elysia'
import {
  CreateWorkerBlockRequestSchema,
  CreateWorkerBlockResponseSchema,
  CustomerIdSchema,
  RequestErrorSchema,
  ServiceFaultSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117CreateworkerblockModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Createworkerblock = new Elysia()
  .model({
    CreateWorkerBlockRequest: CreateWorkerBlockRequestSchema,
    CreateWorkerBlockResponse: CreateWorkerBlockResponseSchema,
    CustomerId: CustomerIdSchema,
    RequestError: RequestErrorSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.CreateWorkerBlock',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetMturkrequesterservicev20170117CreateworkerblockModel.CreateWorkerBlockHeaders,
      body: 'CreateWorkerBlockRequest',
      response: { 200: 'CreateWorkerBlockResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          'The <code>CreateWorkerBlock</code> operation allows you to prevent a Worker from working on your HITs. For example, you can block a Worker who is producing poor quality work. You can block up to 100,000 Workers.',
        operationId: 'CreateWorkerBlock',
      },
    },
  )
