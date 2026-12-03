import { Elysia } from 'elysia'
import {
  FleetIdOrArnSchema,
  GameSessionActivationTimeoutSecondsSchema,
  InternalServiceExceptionSchema,
  InvalidFleetStatusExceptionSchema,
  InvalidRequestExceptionSchema,
  LaunchParametersStringModelSchema,
  LaunchPathStringModelSchema,
  MaxConcurrentGameSessionActivationsSchema,
  NotFoundExceptionSchema,
  PositiveIntegerSchema,
  RuntimeConfigurationSchema,
  ServerProcessSchema,
  ServerProcessListSchema,
  UnauthorizedExceptionSchema,
  UpdateRuntimeConfigurationInputSchema,
  UpdateRuntimeConfigurationOutputSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftUpdateruntimeconfigurationModel } from './model'

export const xAmzTargetGameliftUpdateruntimeconfiguration = new Elysia()
  .model({
    FleetIdOrArn: FleetIdOrArnSchema,
    GameSessionActivationTimeoutSeconds: GameSessionActivationTimeoutSecondsSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidFleetStatusException: InvalidFleetStatusExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LaunchParametersStringModel: LaunchParametersStringModelSchema,
    LaunchPathStringModel: LaunchPathStringModelSchema,
    MaxConcurrentGameSessionActivations: MaxConcurrentGameSessionActivationsSchema,
    NotFoundException: NotFoundExceptionSchema,
    PositiveInteger: PositiveIntegerSchema,
    RuntimeConfiguration: RuntimeConfigurationSchema,
    ServerProcess: ServerProcessSchema,
    ServerProcessList: ServerProcessListSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateRuntimeConfigurationInput: UpdateRuntimeConfigurationInputSchema,
    UpdateRuntimeConfigurationOutput: UpdateRuntimeConfigurationOutputSchema,
  })
  .post('/#X-Amz-Target=GameLift.UpdateRuntimeConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftUpdateruntimeconfigurationModel.UpdateRuntimeConfigurationHeaders,
    body: 'UpdateRuntimeConfigurationInput',
    response: {
      200: 'UpdateRuntimeConfigurationOutput',
      480: 'UnauthorizedException',
      481: 'NotFoundException',
      482: 'InternalServiceException',
      483: 'InvalidRequestException',
      484: 'InvalidFleetStatusException',
    },
    detail: {
      tags: [],
      description:
        "<p>Updates the current runtime configuration for the specified fleet, which tells Amazon GameLift how to launch server processes on all instances in the fleet. You can update a fleet's runtime configuration at any time after the fleet is created; it does not need to be in <code>ACTIVE</code> status.</p> <p>To update runtime configuration, specify the fleet ID and provide a <code>RuntimeConfiguration</code> with an updated set of server process configurations.</p> <p>If successful, the fleet's runtime configuration settings are updated. Each instance in the fleet regularly checks for and retrieves updated runtime configurations. Instances immediately begin complying with the new configuration by launching new server processes or not replacing existing processes when they shut down. Updating a fleet's runtime configuration never affects existing server processes.</p> <p> <b>Learn more</b> </p> <p> <a href=\"https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html\">Setting up Amazon GameLift fleets</a> </p>",
      operationId: 'UpdateRuntimeConfiguration',
    },
  })
