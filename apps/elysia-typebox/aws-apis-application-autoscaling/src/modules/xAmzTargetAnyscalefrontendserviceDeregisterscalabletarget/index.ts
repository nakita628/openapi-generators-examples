import { Elysia } from 'elysia'
import {
  ConcurrentUpdateExceptionSchema,
  DeregisterScalableTargetRequestSchema,
  DeregisterScalableTargetResponseSchema,
  InternalServiceExceptionSchema,
  ObjectNotFoundExceptionSchema,
  ResourceIdMaxLen1600Schema,
  ScalableDimensionSchema,
  ServiceNamespaceSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAnyscalefrontendserviceDeregisterscalabletargetModel } from './model'

export const xAmzTargetAnyscalefrontendserviceDeregisterscalabletarget = new Elysia()
  .model({
    ConcurrentUpdateException: ConcurrentUpdateExceptionSchema,
    DeregisterScalableTargetRequest: DeregisterScalableTargetRequestSchema,
    DeregisterScalableTargetResponse: DeregisterScalableTargetResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    ObjectNotFoundException: ObjectNotFoundExceptionSchema,
    ResourceIdMaxLen1600: ResourceIdMaxLen1600Schema,
    ScalableDimension: ScalableDimensionSchema,
    ServiceNamespace: ServiceNamespaceSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AnyScaleFrontendService.DeregisterScalableTarget',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAnyscalefrontendserviceDeregisterscalabletargetModel.DeregisterScalableTargetHeaders,
      body: 'DeregisterScalableTargetRequest',
      response: {
        200: 'DeregisterScalableTargetResponse',
        480: 'ValidationException',
        481: 'ObjectNotFoundException',
        482: 'ConcurrentUpdateException',
        483: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description:
          '<p>Deregisters an Application Auto Scaling scalable target when you have finished using it. To see which resources have been registered, use <a href="https://docs.aws.amazon.com/autoscaling/application/APIReference/API_DescribeScalableTargets.html">DescribeScalableTargets</a>. </p> <note> <p>Deregistering a scalable target deletes the scaling policies and the scheduled actions that are associated with it.</p> </note>',
        operationId: 'DeregisterScalableTarget',
      },
    },
  )
