import { Elysia } from 'elysia'
import {
  DescribeFleetLocationCapacityInputSchema,
  DescribeFleetLocationCapacityOutputSchema,
  EC2InstanceCountsSchema,
  EC2InstanceTypeSchema,
  FleetArnSchema,
  FleetCapacitySchema,
  FleetIdSchema,
  FleetIdOrArnSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationStringModelSchema,
  NotFoundExceptionSchema,
  UnauthorizedExceptionSchema,
  UnsupportedRegionExceptionSchema,
  WholeNumberSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribefleetlocationcapacityModel } from './model'

export const xAmzTargetGameliftDescribefleetlocationcapacity = new Elysia()
  .model({
    DescribeFleetLocationCapacityInput: DescribeFleetLocationCapacityInputSchema,
    DescribeFleetLocationCapacityOutput: DescribeFleetLocationCapacityOutputSchema,
    EC2InstanceCounts: EC2InstanceCountsSchema,
    EC2InstanceType: EC2InstanceTypeSchema,
    FleetArn: FleetArnSchema,
    FleetCapacity: FleetCapacitySchema,
    FleetId: FleetIdSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationStringModel: LocationStringModelSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UnsupportedRegionException: UnsupportedRegionExceptionSchema,
    WholeNumber: WholeNumberSchema,
  })
  .post('/#X-Amz-Target=GameLift.DescribeFleetLocationCapacity', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetGameliftDescribefleetlocationcapacityModel.DescribeFleetLocationCapacityHeaders,
    body: 'DescribeFleetLocationCapacityInput',
    response: {
      200: 'DescribeFleetLocationCapacityOutput',
      480: 'InternalServiceException',
      481: 'InvalidRequestException',
      482: 'UnauthorizedException',
      483: 'NotFoundException',
      484: 'UnsupportedRegionException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the resource capacity settings for a fleet location. The data returned includes the current capacity (number of EC2 instances) and some scaling settings for the requested fleet location. Use this operation to retrieve capacity information for a fleet\'s remote location or home Region (you can also retrieve home Region capacity by calling <code>DescribeFleetCapacity</code>).</p> <p>To retrieve capacity data, identify a fleet and location. </p> <p>If successful, a <code>FleetCapacity</code> object is returned for the requested fleet location. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/monitoring-cloudwatch.html#gamelift-metrics-fleet">GameLift metrics for fleets</a> </p>',
      operationId: 'DescribeFleetLocationCapacity',
    },
  })
