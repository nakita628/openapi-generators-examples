import { Elysia } from 'elysia'
import {
  ContainerInUseExceptionSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  InternalServerErrorSchema,
  LifecyclePolicySchema,
  PutLifecyclePolicyInputSchema,
  PutLifecyclePolicyOutputSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901PutlifecyclepolicyModel } from './model'

export const xAmzTargetMediastore20170901Putlifecyclepolicy = new Elysia()
  .model({
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    InternalServerError: InternalServerErrorSchema,
    LifecyclePolicy: LifecyclePolicySchema,
    PutLifecyclePolicyInput: PutLifecyclePolicyInputSchema,
    PutLifecyclePolicyOutput: PutLifecyclePolicyOutputSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.PutLifecyclePolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901PutlifecyclepolicyModel.PutLifecyclePolicyHeaders,
    body: 'PutLifecyclePolicyInput',
    response: {
      200: 'PutLifecyclePolicyOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Writes an object lifecycle policy to a container. If the container already has an object lifecycle policy, the service replaces the existing policy with the new policy. It takes up to 20 minutes for the change to take effect.</p> <p>For information about how to construct an object lifecycle policy, see <a href="https://docs.aws.amazon.com/mediastore/latest/ug/policies-object-lifecycle-components.html">Components of an Object Lifecycle Policy</a>.</p>',
      operationId: 'PutLifecyclePolicy',
    },
  })
