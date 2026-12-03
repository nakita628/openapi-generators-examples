import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  FleetArnSchema,
  FleetIdSchema,
  FleetIdOrArnSchema,
  InternalServiceExceptionSchema,
  InvalidFleetStatusExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  LocationStringModelSchema,
  NotFoundExceptionSchema,
  UnauthorizedExceptionSchema,
  UnsupportedRegionExceptionSchema,
  UpdateFleetCapacityInputSchema,
  UpdateFleetCapacityOutputSchema,
  WholeNumberSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftUpdatefleetcapacityModel } from './model'

export const xAmzTargetGameliftUpdatefleetcapacity = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    FleetArn: FleetArnSchema,
    FleetId: FleetIdSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidFleetStatusException: InvalidFleetStatusExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    LocationStringModel: LocationStringModelSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UnsupportedRegionException: UnsupportedRegionExceptionSchema,
    UpdateFleetCapacityInput: UpdateFleetCapacityInputSchema,
    UpdateFleetCapacityOutput: UpdateFleetCapacityOutputSchema,
    WholeNumber: WholeNumberSchema,
  })
  .post('/#X-Amz-Target=GameLift.UpdateFleetCapacity', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftUpdatefleetcapacityModel.UpdateFleetCapacityHeaders,
    body: 'UpdateFleetCapacityInput',
    response: {
      200: 'UpdateFleetCapacityOutput',
      480: 'NotFoundException',
      481: 'ConflictException',
      482: 'LimitExceededException',
      483: 'InvalidFleetStatusException',
      484: 'InternalServiceException',
      485: 'InvalidRequestException',
      486: 'UnauthorizedException',
      487: 'UnsupportedRegionException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates capacity settings for a fleet. For fleets with multiple locations, use this operation to manage capacity settings in each location individually. Fleet capacity determines the number of game sessions and players that can be hosted based on the fleet configuration. Use this operation to set the following fleet capacity properties: </p> <ul> <li> <p>Minimum/maximum size: Set hard limits on fleet capacity. Amazon GameLift cannot set the fleet\'s capacity to a value outside of this range, whether the capacity is changed manually or through automatic scaling. </p> </li> <li> <p>Desired capacity: Manually set the number of Amazon EC2 instances to be maintained in a fleet location. Before changing a fleet\'s desired capacity, you may want to call <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeEC2InstanceLimits.html">DescribeEC2InstanceLimits</a> to get the maximum capacity of the fleet\'s Amazon EC2 instance type. Alternatively, consider using automatic scaling to adjust capacity based on player demand.</p> </li> </ul> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To update capacity for a fleet\'s home Region, or if the fleet has no remote locations, omit the <code>Location</code> parameter. The fleet must be in <code>ACTIVE</code> status. </p> </li> <li> <p>To update capacity for a fleet\'s remote location, include the <code>Location</code> parameter set to the location to be updated. The location must be in <code>ACTIVE</code> status.</p> </li> </ul> <p>If successful, capacity settings are updated immediately. In response a change in desired capacity, Amazon GameLift initiates steps to start new instances or terminate existing instances in the requested fleet location. This continues until the location\'s active instance count matches the new desired instance count. You can track a fleet\'s current capacity by calling <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetCapacity.html">DescribeFleetCapacity</a> or <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetLocationCapacity.html">DescribeFleetLocationCapacity</a>. If the requested desired instance count is higher than the instance type\'s limit, the <code>LimitExceeded</code> exception occurs.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-manage-capacity.html">Scaling fleet capacity</a> </p>',
      operationId: 'UpdateFleetCapacity',
    },
  })
