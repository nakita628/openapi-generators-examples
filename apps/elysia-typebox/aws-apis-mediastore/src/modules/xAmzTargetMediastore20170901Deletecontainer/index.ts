import { Elysia } from 'elysia'
import {
  ContainerInUseExceptionSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  DeleteContainerInputSchema,
  DeleteContainerOutputSchema,
  InternalServerErrorSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901DeletecontainerModel } from './model'

export const xAmzTargetMediastore20170901Deletecontainer = new Elysia()
  .model({
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    DeleteContainerInput: DeleteContainerInputSchema,
    DeleteContainerOutput: DeleteContainerOutputSchema,
    InternalServerError: InternalServerErrorSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.DeleteContainer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901DeletecontainerModel.DeleteContainerHeaders,
    body: 'DeleteContainerInput',
    response: {
      200: 'DeleteContainerOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Deletes the specified container. Before you make a <code>DeleteContainer</code> request, delete any objects in the container or in any folders in the container. You can delete only empty containers. ',
      operationId: 'DeleteContainer',
    },
  })
