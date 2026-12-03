import { Elysia } from 'elysia'
import {
  ConcurrentUpdateExceptionSchema,
  DescribeScheduledActionsRequestSchema,
  DescribeScheduledActionsResponseSchema,
  InternalServiceExceptionSchema,
  InvalidNextTokenExceptionSchema,
  MaxResultsSchema,
  ResourceCapacitySchema,
  ResourceIdMaxLen1600Schema,
  ResourceIdsMaxLen1600Schema,
  ScalableDimensionSchema,
  ScalableTargetActionSchema,
  ScheduledActionSchema,
  ScheduledActionNameSchema,
  ScheduledActionsSchema,
  ServiceNamespaceSchema,
  TimestampTypeSchema,
  ValidationExceptionSchema,
  XmlStringSchema,
} from '../../components/schemas'
import { XAmzTargetAnyscalefrontendserviceDescribescheduledactionsModel } from './model'

export const xAmzTargetAnyscalefrontendserviceDescribescheduledactions = new Elysia()
  .model({
    ConcurrentUpdateException: ConcurrentUpdateExceptionSchema,
    DescribeScheduledActionsRequest: DescribeScheduledActionsRequestSchema,
    DescribeScheduledActionsResponse: DescribeScheduledActionsResponseSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    MaxResults: MaxResultsSchema,
    ResourceCapacity: ResourceCapacitySchema,
    ResourceIdMaxLen1600: ResourceIdMaxLen1600Schema,
    ResourceIdsMaxLen1600: ResourceIdsMaxLen1600Schema,
    ScalableDimension: ScalableDimensionSchema,
    ScalableTargetAction: ScalableTargetActionSchema,
    ScheduledAction: ScheduledActionSchema,
    ScheduledActionName: ScheduledActionNameSchema,
    ScheduledActions: ScheduledActionsSchema,
    ServiceNamespace: ServiceNamespaceSchema,
    TimestampType: TimestampTypeSchema,
    ValidationException: ValidationExceptionSchema,
    XmlString: XmlStringSchema,
  })
  .post(
    '/#X-Amz-Target=AnyScaleFrontendService.DescribeScheduledActions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAnyscalefrontendserviceDescribescheduledactionsModel.DescribeScheduledActionsQuery,
      headers:
        XAmzTargetAnyscalefrontendserviceDescribescheduledactionsModel.DescribeScheduledActionsHeaders,
      body: 'DescribeScheduledActionsRequest',
      response: {
        200: 'DescribeScheduledActionsResponse',
        480: 'ValidationException',
        481: 'InvalidNextTokenException',
        482: 'ConcurrentUpdateException',
        483: 'InternalServiceException',
      },
      detail: {
        tags: [],
        description:
          '<p>Describes the Application Auto Scaling scheduled actions for the specified service namespace.</p> <p>You can filter the results using the <code>ResourceId</code>, <code>ScalableDimension</code>, and <code>ScheduledActionNames</code> parameters.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/application-auto-scaling-scheduled-scaling.html">Scheduled scaling</a> and <a href="https://docs.aws.amazon.com/autoscaling/application/userguide/scheduled-scaling-additional-cli-commands.html">Managing scheduled scaling</a> in the <i>Application Auto Scaling User Guide</i>.</p>',
        operationId: 'DescribeScheduledActions',
      },
    },
  )
