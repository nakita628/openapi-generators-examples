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
  StartFleetActionsInputSchema,
  StartFleetActionsOutputSchema,
  UnauthorizedExceptionSchema,
  UnsupportedRegionExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftStartfleetactionsModel } from './model'

export const xAmzTargetGameliftStartfleetactions = new Elysia()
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
    StartFleetActionsInput: StartFleetActionsInputSchema,
    StartFleetActionsOutput: StartFleetActionsOutputSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UnsupportedRegionException: UnsupportedRegionExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.StartFleetActions', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftStartfleetactionsModel.StartFleetActionsHeaders,
    body: 'StartFleetActionsInput',
    response: {
      200: 'StartFleetActionsOutput',
      480: 'InternalServiceException',
      481: 'InvalidRequestException',
      482: 'UnauthorizedException',
      483: 'NotFoundException',
      484: 'UnsupportedRegionException',
    },
    detail: {
      tags: [],
      description:
        '<p>Resumes certain types of activity on fleet instances that were suspended with <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_StopFleetActions.html">StopFleetActions</a>. For multi-location fleets, fleet actions are managed separately for each location. Currently, this operation is used to restart a fleet\'s auto-scaling activity.</p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To restart actions on instances in the fleet\'s home Region, provide a fleet ID and the type of actions to resume. </p> </li> <li> <p>To restart actions on instances in one of the fleet\'s remote locations, provide a fleet ID, a location name, and the type of actions to resume. </p> </li> </ul> <p>If successful, Amazon GameLift once again initiates scaling events as triggered by the fleet\'s scaling policies. If actions on the fleet location were never stopped, this operation will have no effect.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p>',
      operationId: 'StartFleetActions',
    },
  })
