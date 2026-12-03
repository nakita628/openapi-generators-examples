import { Elysia } from 'elysia'
import {
  CustomerIdSchema,
  IntegerSchema,
  ListWorkerBlocksRequestSchema,
  ListWorkerBlocksResponseSchema,
  PaginationTokenSchema,
  RequestErrorSchema,
  ResultSizeSchema,
  ServiceFaultSchema,
  StringSchema,
  WorkerBlockSchema,
  WorkerBlockListSchema,
} from '../../components/schemas'
import { XAmzTargetMturkrequesterservicev20170117ListworkerblocksModel } from './model'

export const xAmzTargetMturkrequesterservicev20170117Listworkerblocks = new Elysia()
  .model({
    CustomerId: CustomerIdSchema,
    Integer: IntegerSchema,
    ListWorkerBlocksRequest: ListWorkerBlocksRequestSchema,
    ListWorkerBlocksResponse: ListWorkerBlocksResponseSchema,
    PaginationToken: PaginationTokenSchema,
    RequestError: RequestErrorSchema,
    ResultSize: ResultSizeSchema,
    ServiceFault: ServiceFaultSchema,
    String: StringSchema,
    WorkerBlock: WorkerBlockSchema,
    WorkerBlockList: WorkerBlockListSchema,
  })
  .post(
    '/#X-Amz-Target=MTurkRequesterServiceV20170117.ListWorkerBlocks',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetMturkrequesterservicev20170117ListworkerblocksModel.ListWorkerBlocksQuery,
      headers:
        XAmzTargetMturkrequesterservicev20170117ListworkerblocksModel.ListWorkerBlocksHeaders,
      body: 'ListWorkerBlocksRequest',
      response: { 200: 'ListWorkerBlocksResponse', 480: 'ServiceFault', 481: 'RequestError' },
      detail: {
        tags: [],
        description:
          'The <code>ListWorkersBlocks</code> operation retrieves a list of Workers who are blocked from working on your HITs.',
        operationId: 'ListWorkerBlocks',
      },
    },
  )
