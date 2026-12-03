import { Elysia } from 'elysia'
import {
  ContainerInUseExceptionSchema,
  ContainerNameSchema,
  ContainerNotFoundExceptionSchema,
  DeleteMetricPolicyInputSchema,
  DeleteMetricPolicyOutputSchema,
  InternalServerErrorSchema,
  PolicyNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetMediastore20170901DeletemetricpolicyModel } from './model'

export const xAmzTargetMediastore20170901Deletemetricpolicy = new Elysia()
  .model({
    ContainerInUseException: ContainerInUseExceptionSchema,
    ContainerName: ContainerNameSchema,
    ContainerNotFoundException: ContainerNotFoundExceptionSchema,
    DeleteMetricPolicyInput: DeleteMetricPolicyInputSchema,
    DeleteMetricPolicyOutput: DeleteMetricPolicyOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    PolicyNotFoundException: PolicyNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=MediaStore_20170901.DeleteMetricPolicy', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetMediastore20170901DeletemetricpolicyModel.DeleteMetricPolicyHeaders,
    body: 'DeleteMetricPolicyInput',
    response: {
      200: 'DeleteMetricPolicyOutput',
      480: 'ContainerInUseException',
      481: 'ContainerNotFoundException',
      482: 'PolicyNotFoundException',
      483: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        "Deletes the metric policy that is associated with the specified container. If there is no metric policy associated with the container, MediaStore doesn't send metrics to CloudWatch.",
      operationId: 'DeleteMetricPolicy',
    },
  })
