import { Elysia } from 'elysia'
import {
  ContainerInUseExceptionSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  DeleteContainerPolicyInputSchema,
  DeleteContainerPolicyOutputSchema,
  InternalServerErrorSchema,
  PolicyNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901DeletecontainerpolicyModel } from './model'

export const xAmzTargetMediastore20170901Deletecontainerpolicy = new Elysia()
  .model({
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    DeleteContainerPolicyInput: DeleteContainerPolicyInputSchema,
    DeleteContainerPolicyOutput: DeleteContainerPolicyOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    PolicyNotFoundException: PolicyNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.DeleteContainerPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901DeletecontainerpolicyModel.DeleteContainerPolicyHeaders,
    body: 'DeleteContainerPolicyInput',
    response: {
      200: 'DeleteContainerPolicyOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'PolicyNotFoundException',
      483: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Deletes the access policy that is associated with the specified container.',
      operationId: 'DeleteContainerPolicy',
    },
  })
