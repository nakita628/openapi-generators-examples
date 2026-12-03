import { Elysia } from 'elysia'
import {
  BatchDisassociateResourceRequestSchema,
  BatchDisassociateResourceResponseSchema,
  FailedItemSchema,
  FailedItemListSchema,
  FailedItemReasonSchema,
  IdentifierSchema,
  IdentifierListSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101BatchdisassociateresourceModel } from './model'

export const xAmzTargetAwsfms20180101Batchdisassociateresource = new Elysia()
  .model({
    BatchDisassociateResourceRequest: BatchDisassociateResourceRequestSchema,
    BatchDisassociateResourceResponse: BatchDisassociateResourceResponseSchema,
    FailedItem: FailedItemSchema,
    FailedItemList: FailedItemListSchema,
    FailedItemReason: FailedItemReasonSchema,
    Identifier: IdentifierSchema,
    IdentifierList: IdentifierListSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAwsfms20180101BatchdisassociateresourceModel.BatchDisassociateResourceHeaders,
    body: 'BatchDisassociateResourceRequest',
    response: {
      200: 'BatchDisassociateResourceResponse',
      480: 'InvalidOperationException',
      481: 'InternalErrorException',
      482: 'InvalidInputException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Disassociates resources from a Firewall Manager resource set.',
      operationId: 'BatchDisassociateResource',
    },
  })
