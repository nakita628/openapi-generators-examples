import { Elysia } from 'elysia'
import {
  ConcurrentUpdateExceptionSchema,
  DescribeScalingActivitiesRequestSchema,
  DescribeScalingActivitiesResponseSchema,
  IncludeNotScaledActivitiesSchema,
  InternalServiceExceptionSchema,
  InvalidNextTokenExceptionSchema,
  MaxResultsSchema,
  NotScaledReasonSchema,
  NotScaledReasonsSchema,
  ResourceCapacitySchema,
  ResourceIdSchema,
  ResourceIdMaxLen1600Schema,
  ScalableDimensionSchema,
  ScalingActivitiesSchema,
  ScalingActivitySchema,
  ScalingActivityStatusCodeSchema,
  ServiceNamespaceSchema,
  TimestampTypeSchema,
  ValidationExceptionSchema,
  XmlStringSchema,
} from '../../components/schemas'
import { XAmzTargetAnyscalefrontendserviceDescribescalingactivitiesModel } from './model'

export const xAmzTargetAnyscalefrontendserviceDescribescalingactivities = new Elysia()
  .model({
    ConcurrentUpdateException: ConcurrentUpdateExceptionSchema,
    DescribeScalingActivitiesRequest: DescribeScalingActivitiesRequestSchema,
    DescribeScalingActivitiesResponse: DescribeScalingActivitiesResponseSchema,
    IncludeNotScaledActivities: IncludeNotScaledActivitiesSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    MaxResults: MaxResultsSchema,
    NotScaledReason: NotScaledReasonSchema,
    NotScaledReasons: NotScaledReasonsSchema,
    ResourceCapacity: ResourceCapacitySchema,
    ResourceId: ResourceIdSchema,
    ResourceIdMaxLen1600: ResourceIdMaxLen1600Schema,
    ScalableDimension: ScalableDimensionSchema,
    ScalingActivities: ScalingActivitiesSchema,
    ScalingActivity: ScalingActivitySchema,
    ScalingActivityStatusCode: ScalingActivityStatusCodeSchema,
    ServiceNamespace: ServiceNamespaceSchema,
    TimestampType: TimestampTypeSchema,
    ValidationException: ValidationExceptionSchema,
    XmlString: XmlStringSchema,
  })
  .post(
    '/#X-Amz-Target=AnyScaleFrontendService.DescribeScalingActivities',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAnyscalefrontendserviceDescribescalingactivitiesModel.DescribeScalingActivitiesQuery,
      headers:
        XAmzTargetAnyscalefrontendserviceDescribescalingactivitiesModel.DescribeScalingActivitiesHeaders,
      body: 'DescribeScalingActivitiesRequest',
      response: {
        200: 'DescribeScalingActivitiesResponse',
        480: 'ValidationException',
        481: 'InvalidNextTokenException',
        482: 'ConcurrentUpdateException',
        483: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description:
          '<p>Provides descriptive information about the scaling activities in the specified namespace from the previous six weeks.</p> <p>You can filter the results using <code>ResourceId</code> and <code>ScalableDimension</code>.</p> <p>For information about viewing scaling activities using the Amazon Web Services CLI, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-scaling-activities.html">Scaling activities for Application Auto Scaling</a>.</p>',
        operationId: 'DescribeScalingActivities',
      },
    },
  )
