import { Elysia } from 'elysia'
import {
  ComputeNameOrArnSchema,
  DeregisterComputeInputSchema,
  DeregisterComputeOutputSchema,
  FleetIdOrArnSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDeregistercomputeModel } from './model'

export const xAmzTargetGameliftDeregistercompute = new Elysia()
  .model({
    ComputeNameOrArn: ComputeNameOrArnSchema,
    DeregisterComputeInput: DeregisterComputeInputSchema,
    DeregisterComputeOutput: DeregisterComputeOutputSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DeregisterCompute', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDeregistercomputeModel.DeregisterComputeHeaders,
    body: 'DeregisterComputeInput',
    response: {
      200: 'DeregisterComputeOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        'Removes a compute resource from the specified fleet. Deregister your compute resources before you delete the compute.',
      operationId: 'DeregisterCompute',
    },
  })
