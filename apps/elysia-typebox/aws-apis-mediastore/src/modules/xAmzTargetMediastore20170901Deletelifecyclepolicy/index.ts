import { Elysia } from 'elysia'
import {
  ContainerInUseExceptionSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  DeleteLifecyclePolicyInputSchema,
  DeleteLifecyclePolicyOutputSchema,
  InternalServerErrorSchema,
  PolicyNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901DeletelifecyclepolicyModel } from './model'

export const xAmzTargetMediastore20170901Deletelifecyclepolicy = new Elysia()
  .model({
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    DeleteLifecyclePolicyInput: DeleteLifecyclePolicyInputSchema,
    DeleteLifecyclePolicyOutput: DeleteLifecyclePolicyOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    PolicyNotFoundException: PolicyNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.DeleteLifecyclePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901DeletelifecyclepolicyModel.DeleteLifecyclePolicyHeaders,
    body: 'DeleteLifecyclePolicyInput',
    response: {
      200: 'DeleteLifecyclePolicyOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'PolicyNotFoundException',
      483: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Removes an object lifecycle policy from a container. It takes up to 20 minutes for the change to take effect.',
      operationId: 'DeleteLifecyclePolicy',
    },
  })
