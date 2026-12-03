import { Elysia, t } from 'elysia'
import {
  Base62IdSchema,
  DeleteResourceSetRequestSchema,
  InternalErrorExceptionSchema,
  InvalidInputExceptionSchema,
  InvalidOperationExceptionSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsfms20180101DeleteresourcesetModel } from './model'

export const xAmzTargetAwsfms20180101Deleteresourceset = new Elysia()
  .model({
    Base62Id: Base62IdSchema,
    DeleteResourceSetRequest: DeleteResourceSetRequestSchema,
    InternalErrorException: InternalErrorExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidOperationException: InvalidOperationExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsfms20180101DeleteresourcesetModel.DeleteResourceSetHeaders,
    body: 'DeleteResourceSetRequest',
    response: {
      200: t.Void(),
      480: 'ResourceNotFoundException',
      481: 'InvalidOperationException',
      482: 'InternalErrorException',
      483: 'InvalidInputException',
    },
    detail: {
      tags: [],
      description: 'Deletes the specified <a>ResourceSet</a>.',
      operationId: 'DeleteResourceSet',
    },
  })
