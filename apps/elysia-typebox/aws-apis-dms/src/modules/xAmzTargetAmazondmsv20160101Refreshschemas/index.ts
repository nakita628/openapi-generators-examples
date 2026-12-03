import { Elysia } from 'elysia'
import {
  InvalidResourceStateFaultSchema,
  KMSKeyNotAccessibleFaultSchema,
  RefreshSchemasMessageSchema,
  RefreshSchemasResponseSchema,
  RefreshSchemasStatusSchema,
  RefreshSchemasStatusTypeValueSchema,
  ResourceNotFoundFaultSchema,
  ResourceQuotaExceededFaultSchema,
  StringSchema,
  TStampSchema,
} from '../../components/schemas'
import { XAmzTargetAmazondmsv20160101RefreshschemasModel } from './model'

export const xAmzTargetAmazondmsv20160101Refreshschemas = new Elysia()
  .model({
    InvalidResourceStateFault: InvalidResourceStateFaultSchema,
    KMSKeyNotAccessibleFault: KMSKeyNotAccessibleFaultSchema,
    RefreshSchemasMessage: RefreshSchemasMessageSchema,
    RefreshSchemasResponse: RefreshSchemasResponseSchema,
    RefreshSchemasStatus: RefreshSchemasStatusSchema,
    RefreshSchemasStatusTypeValue: RefreshSchemasStatusTypeValueSchema,
    ResourceNotFoundFault: ResourceNotFoundFaultSchema,
    ResourceQuotaExceededFault: ResourceQuotaExceededFaultSchema,
    String: StringSchema,
    TStamp: TStampSchema,
  })
  .post('/#X-Amz-Target=AmazonDMSv20160101.RefreshSchemas', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazondmsv20160101RefreshschemasModel.RefreshSchemasHeaders,
    body: 'RefreshSchemasMessage',
    response: {
      200: 'RefreshSchemasResponse',
      480: 'InvalidResourceStateFault',
      481: 'ResourceNotFoundFault',
      482: 'KMSKeyNotAccessibleFault',
      483: 'ResourceQuotaExceededFault',
    },
    detail: {
      tags: [],
      description:
        'Populates the schema for the specified endpoint. This is an asynchronous operation and can take several minutes. You can check the status of this operation by calling the DescribeRefreshSchemasStatus operation.',
      operationId: 'RefreshSchemas',
    },
  })
