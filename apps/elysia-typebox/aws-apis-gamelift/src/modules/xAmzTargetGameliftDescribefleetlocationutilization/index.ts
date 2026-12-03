import { Elysia } from 'elysia'
import {
  DescribeFleetLocationUtilizationInputSchema,
  DescribeFleetLocationUtilizationOutputSchema,
  FleetArnSchema,
  FleetIdSchema,
  FleetIdOrArnSchema,
  FleetUtilizationSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationStringModelSchema,
  NotFoundExceptionSchema,
  UnauthorizedExceptionSchema,
  UnsupportedRegionExceptionSchema,
  WholeNumberSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribefleetlocationutilizationModel } from './model'

export const xAmzTargetGameliftDescribefleetlocationutilization = new Elysia()
  .model({
    DescribeFleetLocationUtilizationInput: DescribeFleetLocationUtilizationInputSchema,
    DescribeFleetLocationUtilizationOutput: DescribeFleetLocationUtilizationOutputSchema,
    FleetArn: FleetArnSchema,
    FleetId: FleetIdSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    FleetUtilization: FleetUtilizationSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationStringModel: LocationStringModelSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UnsupportedRegionException: UnsupportedRegionExceptionSchema,
    WholeNumber: WholeNumberSchema,
  })
  .post('/#X-Amz-Target=GameLift.DescribeFleetLocationUtilization', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetGameliftDescribefleetlocationutilizationModel.DescribeFleetLocationUtilizationHeaders,
    body: 'DescribeFleetLocationUtilizationInput',
    response: {
      200: 'DescribeFleetLocationUtilizationOutput',
      480: 'InternalServiceException',
      481: 'InvalidRequestException',
      482: 'UnauthorizedException',
      483: 'NotFoundException',
      484: 'UnsupportedRegionException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves current usage data for a fleet location. Utilization data provides a snapshot of current game hosting activity at the requested location. Use this operation to retrieve utilization information for a fleet\'s remote location or home Region (you can also retrieve home Region utilization by calling <code>DescribeFleetUtilization</code>).</p> <p>To retrieve utilization data, identify a fleet and location. </p> <p>If successful, a <code>FleetUtilization</code> object is returned for the requested fleet location. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html#gamelift-metrics-fleet">GameLift metrics for fleets</a> </p>',
      operationId: 'DescribeFleetLocationUtilization',
    },
  })
