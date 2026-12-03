import { Elysia } from 'elysia'
import {
  ContainerInUseExceptionSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  ContainerPolicySchema,
  GetContainerPolicyInputSchema,
  GetContainerPolicyOutputSchema,
  InternalServerErrorSchema,
  PolicyNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901GetcontainerpolicyModel } from './model'

export const xAmzTargetMediastore20170901Getcontainerpolicy = new Elysia()
  .model({
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    ContainerPolicy: ContainerPolicySchema,
    GetContainerPolicyInput: GetContainerPolicyInputSchema,
    GetContainerPolicyOutput: GetContainerPolicyOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    PolicyNotFoundException: PolicyNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.GetContainerPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901GetcontainerpolicyModel.GetContainerPolicyHeaders,
    body: 'GetContainerPolicyInput',
    response: {
      200: 'GetContainerPolicyOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'PolicyNotFoundException',
      483: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Retrieves the access policy for the specified container. For information about the data that is included in an access policy, see the <a href="https://aws.amazon.com/documentation/iam/">AWS Identity and Access Management User Guide</a>.',
      operationId: 'GetContainerPolicy',
    },
  })
