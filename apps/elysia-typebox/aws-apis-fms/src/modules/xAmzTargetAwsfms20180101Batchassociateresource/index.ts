import { Elysia } from 'elysia'
import {
  BatchAssociateResourceRequestSchema,
  BatchAssociateResourceResponseSchema,
  FailedItemSchema,
  FailedItemListSchema,
  FailedItemReasonSchema,
  IdentifierSchema,
  IdentifierListSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101BatchassociateresourceModel } from './model'

export const xAmzTargetAwsfms20180101Batchassociateresource = new Elysia()
  .model({
    BatchAssociateResourceRequest: BatchAssociateResourceRequestSchema,
    BatchAssociateResourceResponse: BatchAssociateResourceResponseSchema,
    FailedItem: FailedItemSchema,
    FailedItemList: FailedItemListSchema,
    FailedItemReason: FailedItemReasonSchema,
    Identifier: IdentifierSchema,
    IdentifierList: IdentifierListSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101BatchassociateresourceModel.BatchAssociateResourceHeaders,
    body: 'BatchAssociateResourceRequest',
    response: {
      200: 'BatchAssociateResourceResponse',
      480: 'InvalidOperationException',
      481: 'InternalErrorException',
      482: 'InvalidInputException',
      483: 'LimitExceededException',
      484: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Associate resources to a Firewall Manager resource set.',
      operationId: 'BatchAssociateResource',
    },
  })
