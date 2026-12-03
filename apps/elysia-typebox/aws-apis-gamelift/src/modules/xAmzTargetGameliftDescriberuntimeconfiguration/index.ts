import { Elysia } from 'elysia'
import {
  DescribeRuntimeConfigurationInputSchema,
  DescribeRuntimeConfigurationOutputSchema,
  FleetIdOrArnSchema,
  GameSessionActivationTimeoutSecondsSchema,
  InternalServiceExceptionSchema,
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
} from '../../components/schemas'
import { XAmzTargetGameliftDescriberuntimeconfigurationModel } from './model'

export const xAmzTargetGameliftDescriberuntimeconfiguration = new Elysia()
  .model({
    DescribeRuntimeConfigurationInput: DescribeRuntimeConfigurationInputSchema,
    DescribeRuntimeConfigurationOutput: DescribeRuntimeConfigurationOutputSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    GameSessionActivationTimeoutSeconds: GameSessionActivationTimeoutSecondsSchema,
    InternalServiceException: InternalServiceExceptionSchema,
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
  })
  .post('/#X-Amz-Target=GameLift.DescribeRuntimeConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetGameliftDescriberuntimeconfigurationModel.DescribeRuntimeConfigurationHeaders,
    body: 'DescribeRuntimeConfigurationInput',
    response: {
      200: 'DescribeRuntimeConfigurationOutput',
      480: 'UnauthorizedException',
      481: 'NotFoundException',
      482: 'InternalServiceException',
      483: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves a fleet\'s runtime configuration settings. The runtime configuration tells Amazon GameLift which server processes to run (and how) on each instance in the fleet.</p> <p>To get the runtime configuration that is currently in forces for a fleet, provide the fleet ID. </p> <p>If successful, a <code>RuntimeConfiguration</code> object is returned for the requested fleet. If the requested fleet has been deleted, the result set is empty.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-multiprocess.html">Running multiple processes on a fleet</a> </p>',
      operationId: 'DescribeRuntimeConfiguration',
    },
  })
