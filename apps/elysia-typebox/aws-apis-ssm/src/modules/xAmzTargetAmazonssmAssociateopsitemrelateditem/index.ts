import { Elysia } from 'elysia'
import {
  AssociateOpsItemRelatedItemRequestSchema,
  AssociateOpsItemRelatedItemResponseSchema,
  InternalServerErrorSchema,
  OpsItemIdSchema,
  OpsItemInvalidParameterExceptionSchema,
  OpsItemLimitExceededExceptionSchema,
  OpsItemNotFoundExceptionSchema,
  OpsItemRelatedItemAlreadyExistsExceptionSchema,
  OpsItemRelatedItemAssociationIdSchema,
  OpsItemRelatedItemAssociationResourceTypeSchema,
  OpsItemRelatedItemAssociationResourceUriSchema,
  OpsItemRelatedItemAssociationTypeSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmAssociateopsitemrelateditemModel } from './model'

export const xAmzTargetAmazonssmAssociateopsitemrelateditem = new Elysia()
  .model({
    AssociateOpsItemRelatedItemRequest: AssociateOpsItemRelatedItemRequestSchema,
    AssociateOpsItemRelatedItemResponse: AssociateOpsItemRelatedItemResponseSchema,
    InternalServerError: InternalServerErrorSchema,
    OpsItemId: OpsItemIdSchema,
    OpsItemInvalidParameterException: OpsItemInvalidParameterExceptionSchema,
    OpsItemLimitExceededException: OpsItemLimitExceededExceptionSchema,
    OpsItemNotFoundException: OpsItemNotFoundExceptionSchema,
    OpsItemRelatedItemAlreadyExistsException: OpsItemRelatedItemAlreadyExistsExceptionSchema,
    OpsItemRelatedItemAssociationId: OpsItemRelatedItemAssociationIdSchema,
    OpsItemRelatedItemAssociationResourceType: OpsItemRelatedItemAssociationResourceTypeSchema,
    OpsItemRelatedItemAssociationResourceUri: OpsItemRelatedItemAssociationResourceUriSchema,
    OpsItemRelatedItemAssociationType: OpsItemRelatedItemAssociationTypeSchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.AssociateOpsItemRelatedItem', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAmazonssmAssociateopsitemrelateditemModel.AssociateOpsItemRelatedItemHeaders,
    body: 'AssociateOpsItemRelatedItemRequest',
    response: {
      200: 'AssociateOpsItemRelatedItemResponse',
      480: 'InternalServerError',
      481: 'OpsItemNotFoundException',
      482: 'OpsItemLimitExceededException',
      483: 'OpsItemInvalidParameterException',
      484: 'OpsItemRelatedItemAlreadyExistsException',
    },
    detail: {
      tags: [],
      description:
        'Associates a related item to a Systems Manager OpsCenter OpsItem. For example, you can associate an Incident Manager incident or analysis with an OpsItem. Incident Manager and OpsCenter are capabilities of Amazon Web Services Systems Manager.',
      operationId: 'AssociateOpsItemRelatedItem',
    },
  })
