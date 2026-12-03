import { Elysia } from 'elysia'
import {
  DisassociateOpsItemRelatedItemRequestSchema,
  DisassociateOpsItemRelatedItemResponseSchema,
  InternalServerErrorSchema,
  OpsItemIdSchema,
  OpsItemInvalidParameterExceptionSchema,
  OpsItemNotFoundExceptionSchema,
  OpsItemRelatedItemAssociationIdSchema,
  OpsItemRelatedItemAssociationNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmDisassociateopsitemrelateditemModel } from './model'

export const xAmzTargetAmazonssmDisassociateopsitemrelateditem = new Elysia()
  .model({
    DisassociateOpsItemRelatedItemRequest: DisassociateOpsItemRelatedItemRequestSchema,
    DisassociateOpsItemRelatedItemResponse: DisassociateOpsItemRelatedItemResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    OpsItemId: OpsItemIdSchema,
    OpsItemInvalidParameterException: OpsItemInvalidParameterExceptionSchema,
    OpsItemNotFoundException: OpsItemNotFoundExceptionSchema,
    OpsItemRelatedItemAssociationId: OpsItemRelatedItemAssociationIdSchema,
    OpsItemRelatedItemAssociationNotFoundException:
      OpsItemRelatedItemAssociationNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.DisassociateOpsItemRelatedItem', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAmazonssmDisassociateopsitemrelateditemModel.DisassociateOpsItemRelatedItemHeaders,
    body: 'DisassociateOpsItemRelatedItemRequest',
    response: {
      200: 'DisassociateOpsItemRelatedItemResponse',
      480: 'InternalServerError',
      481: 'OpsItemRelatedItemAssociationNotFoundException',
      482: 'OpsItemNotFoundException',
      483: 'OpsItemInvalidParameterException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the association between an OpsItem and a related item. For example, this API operation can delete an Incident Manager incident from an OpsItem. Incident Manager is a capability of Amazon Web Services Systems Manager.',
      operationId: 'DisassociateOpsItemRelatedItem',
    },
  })
