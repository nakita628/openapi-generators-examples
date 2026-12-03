import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  CancelChangeSetResponseSchema,
  InternalServiceExceptionSchema,
  ResourceIdSchema,
  ResourceInUseExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { CancelchangesetCatalogChangesetidModel } from './model'

export const cancelchangesetCatalogChangesetid = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    CancelChangeSetResponse: CancelChangeSetResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    ResourceId: ResourceIdSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .patch('/CancelChangeSet#catalog&changeSetId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CancelchangesetCatalogChangesetidModel.CancelChangeSetQuery,
    headers: CancelchangesetCatalogChangesetidModel.CancelChangeSetHeaders,
    response: {
      200: 'CancelChangeSetResponse',
      480: 'InternalServiceException',
      481: 'AccessDeniedException',
      482: 'ValidationException',
      483: 'ResourceNotFoundException',
      484: 'ResourceInUseException',
      485: 'ThrottlingException',
    },
    detail: {
      tags: [],
      description:
        'Used to cancel an open change request. Must be sent before the status of the request changes to <code>APPLYING</code>, the final stage of completing your change request. You can describe a change during the 60-day request history retention period for API calls.',
      operationId: 'CancelChangeSet',
    },
  })
