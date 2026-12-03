import { Elysia } from 'elysia'
import {
  DescribeFleetUtilizationInputSchema,
  DescribeFleetUtilizationOutputSchema,
  FleetArnSchema,
  FleetIdSchema,
  FleetIdOrArnSchema,
  FleetIdOrArnListSchema,
  FleetUtilizationSchema,
  FleetUtilizationListSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationStringModelSchema,
  NonZeroAndMaxStringSchema,
  NotFoundExceptionSchema,
  PositiveIntegerSchema,
  UnauthorizedExceptionSchema,
  WholeNumberSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribefleetutilizationModel } from './model'

export const xAmzTargetGameliftDescribefleetutilization = new Elysia()
  .model({
    DescribeFleetUtilizationInput: DescribeFleetUtilizationInputSchema,
    DescribeFleetUtilizationOutput: DescribeFleetUtilizationOutputSchema,
    FleetArn: FleetArnSchema,
    FleetId: FleetIdSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    FleetIdOrArnList: FleetIdOrArnListSchema,
    FleetUtilization: FleetUtilizationSchema,
    FleetUtilizationList: FleetUtilizationListSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationStringModel: LocationStringModelSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    PositiveInteger: PositiveIntegerSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    WholeNumber: WholeNumberSchema,
  })
  .post('/#X-Amz-Target=GameLift.DescribeFleetUtilization', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetGameliftDescribefleetutilizationModel.DescribeFleetUtilizationQuery,
    headers: XAmzTargetGameliftDescribefleetutilizationModel.DescribeFleetUtilizationHeaders,
    body: 'DescribeFleetUtilizationInput',
    response: {
      200: 'DescribeFleetUtilizationOutput',
      480: 'InternalServiceException',
      481: 'NotFoundException',
      482: 'InvalidRequestException',
      483: 'UnauthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves utilization statistics for one or more fleets. Utilization data provides a snapshot of how the fleet\'s hosting resources are currently being used. For fleets with remote locations, this operation retrieves data for the fleet\'s home Region only. See <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetLocationUtilization.html">DescribeFleetLocationUtilization</a> to get utilization statistics for a fleet\'s remote locations.</p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To get utilization data for one or more specific fleets, provide a list of fleet IDs or fleet ARNs. </p> </li> <li> <p>To get utilization data for all fleets, do not provide a fleet identifier. </p> </li> </ul> <p>When requesting multiple fleets, use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_FleetUtilization.html">FleetUtilization</a> object is returned for each requested fleet ID, unless the fleet identifier is not found. Each fleet utilization object includes a <code>Location</code> property, which is set to the fleet\'s home Region. </p> <note> <p>Some API operations may limit the number of fleet IDs allowed in one request. If a request exceeds this limit, the request fails and the error message includes the maximum allowed.</p> </note> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift Fleets</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html#gamelift-metrics-fleet">GameLift Metrics for Fleets</a> </p>',
      operationId: 'DescribeFleetUtilization',
    },
  })
