import { Elysia } from 'elysia'
import {
  ContainerInUseExceptionSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  ContainerPolicySchema,
  InternalServerErrorSchema,
  PutContainerPolicyInputSchema,
  PutContainerPolicyOutputSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901PutcontainerpolicyModel } from './model'

export const xAmzTargetMediastore20170901Putcontainerpolicy = new Elysia()
  .model({
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    ContainerPolicy: ContainerPolicySchema,
    InternalServerError: InternalServerErrorSchema,
    PutContainerPolicyInput: PutContainerPolicyInputSchema,
    PutContainerPolicyOutput: PutContainerPolicyOutputSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.PutContainerPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901PutcontainerpolicyModel.PutContainerPolicyHeaders,
    body: 'PutContainerPolicyInput',
    response: {
      200: 'PutContainerPolicyOutput',
      480: 'ContainerNotFoundException',
      481: 'ContainerInUseException',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates an access policy for the specified container to restrict the users and clients that can access it. For information about the data that is included in an access policy, see the <a href="https://aws.amazon.com/documentation/iam/">AWS Identity and Access Management User Guide</a>.</p> <p>For this release of the REST API, you can create only one policy for a container. If you enter <code>PutContainerPolicy</code> twice, the second command modifies the existing policy. </p>',
      operationId: 'PutContainerPolicy',
    },
  })
