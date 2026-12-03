import { Elysia } from 'elysia'
import {
  ConcurrentUpdateExceptionSchema,
  InternalServiceExceptionSchema,
  LimitExceededExceptionSchema,
  RegisterScalableTargetRequestSchema,
  RegisterScalableTargetResponseSchema,
  ResourceCapacitySchema,
  ResourceIdMaxLen1600Schema,
  ScalableDimensionSchema,
  ScalingSuspendedSchema,
  ServiceNamespaceSchema,
  SuspendedStateSchema,
  TagMapSchema,
  TagValueSchema,
  ValidationExceptionSchema,
  XmlStringSchema,
} from '../../components/schemas'
import { XAmzTargetAnyscalefrontendserviceRegisterscalabletargetModel } from './model'

export const xAmzTargetAnyscalefrontendserviceRegisterscalabletarget = new Elysia()
  .model({
    ConcurrentUpdateException: ConcurrentUpdateExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    RegisterScalableTargetRequest: RegisterScalableTargetRequestSchema,
    RegisterScalableTargetResponse: RegisterScalableTargetResponseSchema,
    ResourceCapacity: ResourceCapacitySchema,
    ResourceIdMaxLen1600: ResourceIdMaxLen1600Schema,
    ScalableDimension: ScalableDimensionSchema,
    ScalingSuspended: ScalingSuspendedSchema,
    ServiceNamespace: ServiceNamespaceSchema,
    SuspendedState: SuspendedStateSchema,
    TagMap: TagMapSchema,
    TagValue: TagValueSchema,
    ValidationException: ValidationExceptionSchema,
    XmlString: XmlStringSchema,
  })
  .post(
    '/#X-Amz-Target=AnyScaleFrontendService.RegisterScalableTarget',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAnyscalefrontendserviceRegisterscalabletargetModel.RegisterScalableTargetHeaders,
      body: 'RegisterScalableTargetRequest',
      response: {
        200: 'RegisterScalableTargetResponse',
        480: 'ValidationException',
        481: 'LimitExceededException',
        482: 'ConcurrentUpdateException',
        483: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description:
          '<p>Registers or updates a scalable target, which is the resource that you want to scale.</p> <p>Scalable targets are uniquely identified by the combination of resource ID, scalable dimension, and namespace, which represents some capacity dimension of the underlying service.</p> <p>When you register a new scalable target, you must specify values for the minimum and maximum capacity. If the specified resource is not active in the target service, this operation does not change the resource\'s current capacity. Otherwise, it changes the resource\'s current capacity to a value that is inside of this range.</p> <p>If you add a scaling policy, current capacity is adjustable within the specified range when scaling starts. Application Auto Scaling scaling policies will not scale capacity to values that are outside of the minimum and maximum range.</p> <p>After you register a scalable target, you do not need to register it again to use other Application Auto Scaling operations. To see which resources have been registered, use <a href="https://docs.aws.amazon.com/autoscaling/application/APIReference/API_DescribeScalableTargets.html">DescribeScalableTargets</a>. You can also view the scaling policies for a service namespace by using <a href="https://docs.aws.amazon.com/autoscaling/application/APIReference/API_DescribeScalableTargets.html">DescribeScalableTargets</a>. If you no longer need a scalable target, you can deregister it by using <a href="https://docs.aws.amazon.com/autoscaling/application/APIReference/API_DeregisterScalableTarget.html">DeregisterScalableTarget</a>.</p> <p>To update a scalable target, specify the parameters that you want to change. Include the parameters that identify the scalable target: resource ID, scalable dimension, and namespace. Any parameters that you don\'t specify are not changed by this update request. </p> <note> <p>If you call the <code>RegisterScalableTarget</code> API operation to create a scalable target, there might be a brief delay until the operation achieves <a href="https://en.wikipedia.org/wiki/Eventual_consistency">eventual consistency</a>. You might become aware of this brief delay if you get unexpected errors when performing sequential operations. The typical strategy is to retry the request, and some Amazon Web Services SDKs include automatic backoff and retry logic.</p> <p>If you call the <code>RegisterScalableTarget</code> API operation to update an existing scalable target, Application Auto Scaling retrieves the current capacity of the resource. If it\'s below the minimum capacity or above the maximum capacity, Application Auto Scaling adjusts the capacity of the scalable target to place it within these bounds, even if you don\'t include the <code>MinCapacity</code> or <code>MaxCapacity</code> request parameters.</p> </note>',
        operationId: 'RegisterScalableTarget',
      },
    },
  )
