import { Elysia } from 'elysia'
import {
  DescribeRefreshSchemasStatusMessageSchema,
  DescribeRefreshSchemasStatusResponseSchema,
  InvalidResourceStateFaultSchema,
  RefreshSchemasStatusSchema,
  RefreshSchemasStatusTypeValueSchema,
  ResourceNotFoundFaultSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101DescriberefreshschemasstatusModel } from './model'

export const xAmzTargetAmazondmsv20160101Describerefreshschemasstatus = new Elysia()
  .model({
    DescribeRefreshSchemasStatusMessage: DescribeRefreshSchemasStatusMessageSchema,
    DescribeRefreshSchemasStatusResponse: DescribeRefreshSchemasStatusResponseSchema,
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    RefreshSchemasStatus: RefreshSchemasStatusSchema,
    RefreshSchemasStatusTypeValue: RefreshSchemasStatusTypeValueSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonDMSv20160101.DescribeRefreshSchemasStatus',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazondmsv20160101DescriberefreshschemasstatusModel.DescribeRefreshSchemasStatusHeaders,
      body: 'DescribeRefreshSchemasStatusMessage',
      response: {
        200: 'DescribeRefreshSchemasStatusResponse',
        480: 'InvalidResourceStateFault',
        481: 'ResourceNotFoundFault',
      },
      detail: {
        tags: [],
        description: 'Returns the status of the RefreshSchemas operation.',
        operationId: 'DescribeRefreshSchemasStatus',
      },
    },
  )
