import { Elysia } from 'elysia'
import {
  ContainerInUseExceptionSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  GetLifecyclePolicyInputSchema,
  GetLifecyclePolicyOutputSchema,
  InternalServerErrorSchema,
  LifecyclePolicySchema,
  PolicyNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901GetlifecyclepolicyModel } from './model'

export const xAmzTargetMediastore20170901Getlifecyclepolicy = new Elysia()
  .model({
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    GetLifecyclePolicyInput: GetLifecyclePolicyInputSchema,
    GetLifecyclePolicyOutput: GetLifecyclePolicyOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    LifecyclePolicy: LifecyclePolicySchema,
    PolicyNotFoundException: PolicyNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.GetLifecyclePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901GetlifecyclepolicyModel.GetLifecyclePolicyHeaders,
    body: 'GetLifecyclePolicyInput',
    response: {
      200: 'GetLifecyclePolicyOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'PolicyNotFoundException',
      483: 'InternalServerError',
    },
    detail: {
      tags: [],
      description: 'Retrieves the object lifecycle policy that is assigned to a container.',
      operationId: 'GetLifecyclePolicy',
    },
  })
