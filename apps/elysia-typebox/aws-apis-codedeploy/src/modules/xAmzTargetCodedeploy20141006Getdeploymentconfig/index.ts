import { Elysia } from 'elysia'
import {
  ComputePlatformSchema,
  DeploymentConfigDoesNotExistExceptionSchema,
  DeploymentConfigIdSchema,
  DeploymentConfigInfoSchema,
  DeploymentConfigNameSchema,
  DeploymentConfigNameRequiredExceptionSchema,
  GetDeploymentConfigInputSchema,
  GetDeploymentConfigOutputSchema,
  InvalidComputePlatformExceptionSchema,
  InvalidDeploymentConfigNameExceptionSchema,
  MinimumHealthyHostsSchema,
  MinimumHealthyHostsTypeSchema,
  MinimumHealthyHostsValueSchema,
  PercentageSchema,
  TimeBasedCanarySchema,
  TimeBasedLinearSchema,
  TimestampSchema,
  TrafficRoutingConfigSchema,
  TrafficRoutingTypeSchema,
  WaitTimeInMinsSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006GetdeploymentconfigModel } from './model'

export const xAmzTargetCodedeploy20141006Getdeploymentconfig = new Elysia()
  .model({
    ComputePlatform: ComputePlatformSchema,
    DeploymentConfigDoesNotExistException: DeploymentConfigDoesNotExistExceptionSchema,
    DeploymentConfigId: DeploymentConfigIdSchema,
    DeploymentConfigInfo: DeploymentConfigInfoSchema,
    DeploymentConfigName: DeploymentConfigNameSchema,
    DeploymentConfigNameRequiredException: DeploymentConfigNameRequiredExceptionSchema,
    GetDeploymentConfigInput: GetDeploymentConfigInputSchema,
    GetDeploymentConfigOutput: GetDeploymentConfigOutputSchema,
    InvalidComputePlatformException: InvalidComputePlatformExceptionSchema,
    InvalidDeploymentConfigNameException: InvalidDeploymentConfigNameExceptionSchema,
    MinimumHealthyHosts: MinimumHealthyHostsSchema,
    MinimumHealthyHostsType: MinimumHealthyHostsTypeSchema,
    MinimumHealthyHostsValue: MinimumHealthyHostsValueSchema,
    Percentage: PercentageSchema,
    TimeBasedCanary: TimeBasedCanarySchema,
    TimeBasedLinear: TimeBasedLinearSchema,
    Timestamp: TimestampSchema,
    TrafficRoutingConfig: TrafficRoutingConfigSchema,
    TrafficRoutingType: TrafficRoutingTypeSchema,
    WaitTimeInMins: WaitTimeInMinsSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.GetDeploymentConfig', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006GetdeploymentconfigModel.GetDeploymentConfigHeaders,
    body: 'GetDeploymentConfigInput',
    response: {
      200: 'GetDeploymentConfigOutput',
      480: 'InvalidDeploymentConfigNameException',
      481: 'DeploymentConfigNameRequiredException',
      482: 'DeploymentConfigDoesNotExistException',
      483: 'InvalidComputePlatformException',
    },
    detail: {
      tags: [],
      description: 'Gets information about a deployment configuration.',
      operationId: 'GetDeploymentConfig',
    },
  })
