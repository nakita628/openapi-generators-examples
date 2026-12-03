import { Elysia } from 'elysia'
import {
  ContainerInUseExceptionSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  CorsPolicyNotFoundExceptionSchema,
  DeleteCorsPolicyInputSchema,
  DeleteCorsPolicyOutputSchema,
  InternalServerErrorSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901DeletecorspolicyModel } from './model'

export const xAmzTargetMediastore20170901Deletecorspolicy = new Elysia()
  .model({
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    CorsPolicyNotFoundException: CorsPolicyNotFoundExceptionSchema,
    DeleteCorsPolicyInput: DeleteCorsPolicyInputSchema,
    DeleteCorsPolicyOutput: DeleteCorsPolicyOutputSchema,
    InternalServerError: InternalServerErrorSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.DeleteCorsPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901DeletecorspolicyModel.DeleteCorsPolicyHeaders,
    body: 'DeleteCorsPolicyInput',
    response: {
      200: 'DeleteCorsPolicyOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'CorsPolicyNotFoundException',
      483: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes the cross-origin resource sharing (CORS) configuration information that is set for the container.</p> <p>To use this operation, you must have permission to perform the <code>MediaStore:DeleteCorsPolicy</code> action. The container owner has this permission by default and can grant this permission to others.</p>',
      operationId: 'DeleteCorsPolicy',
    },
  })
