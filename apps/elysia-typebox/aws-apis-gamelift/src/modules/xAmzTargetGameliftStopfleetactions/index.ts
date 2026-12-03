import { Elysia } from 'elysia'
import {
  FleetActionSchema,
  FleetActionListSchema,
  FleetArnSchema,
  FleetIdSchema,
  FleetIdOrArnSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationStringModelSchema,
  NotFoundExceptionSchema,
  StopFleetActionsInputSchema,
  StopFleetActionsOutputSchema,
  UnauthorizedExceptionSchema,
  UnsupportedRegionExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftStopfleetactionsModel } from './model'

export const xAmzTargetGameliftStopfleetactions = new Elysia()
  .model({
    FleetAction: FleetActionSchema,
    FleetActionList: FleetActionListSchema,
    FleetArn: FleetArnSchema,
    FleetId: FleetIdSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationStringModel: LocationStringModelSchema,
    NotFoundException: NotFoundExceptionSchema,
    StopFleetActionsInput: StopFleetActionsInputSchema,
    StopFleetActionsOutput: StopFleetActionsOutputSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UnsupportedRegionException: UnsupportedRegionExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.StopFleetActions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftStopfleetactionsModel.StopFleetActionsHeaders,
    body: 'StopFleetActionsInput',
    response: {
      200: 'StopFleetActionsOutput',
      480: 'InternalServiceException',
      481: 'InvalidRequestException',
      482: 'UnauthorizedException',
      483: 'NotFoundException',
      484: 'UnsupportedRegionException',
    },
    detail: {
      tags: [],
      description:
        '<p>Suspends certain types of activity in a fleet location. Currently, this operation is used to stop auto-scaling activity. For multi-location fleets, fleet actions are managed separately for each location. </p> <p>Stopping fleet actions has several potential purposes. It allows you to temporarily stop auto-scaling activity but retain your scaling policies for use in the future. For multi-location fleets, you can set up fleet-wide auto-scaling, and then opt out of it for certain locations. </p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To stop actions on instances in the fleet\'s home Region, provide a fleet ID and the type of actions to suspend. </p> </li> <li> <p>To stop actions on instances in one of the fleet\'s remote locations, provide a fleet ID, a location name, and the type of actions to suspend. </p> </li> </ul> <p>If successful, Amazon GameLift no longer initiates scaling events except in response to manual changes using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_UpdateFleetCapacity.html">UpdateFleetCapacity</a>.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift Fleets</a> </p>',
      operationId: 'StopFleetActions',
    },
  })
