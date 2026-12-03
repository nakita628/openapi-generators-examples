import { Elysia } from 'elysia'
import {
  DeploymentDoesNotExistExceptionSchema,
  DeploymentIdSchema,
  DeploymentIdRequiredExceptionSchema,
  DeploymentNotStartedExceptionSchema,
  InstanceIdSchema,
  InstanceStatusSchema,
  InstanceStatusListSchema,
  InstanceTypeSchema,
  InstanceTypeListSchema,
  InstancesListSchema,
  InvalidComputePlatformExceptionSchema,
  InvalidDeploymentIdExceptionSchema,
  InvalidDeploymentInstanceTypeExceptionSchema,
  InvalidInstanceStatusExceptionSchema,
  InvalidInstanceTypeExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidTargetFilterNameExceptionSchema,
  ListDeploymentInstancesInputSchema,
  ListDeploymentInstancesOutputSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006ListdeploymentinstancesModel } from './model'

export const xAmzTargetCodedeploy20141006Listdeploymentinstances = new Elysia()
  .model({
    DeploymentDoesNotExistException: DeploymentDoesNotExistExceptionSchema,
    DeploymentId: DeploymentIdSchema,
    DeploymentIdRequiredException: DeploymentIdRequiredExceptionSchema,
    DeploymentNotStartedException: DeploymentNotStartedExceptionSchema,
    InstanceId: InstanceIdSchema,
    InstanceStatus: InstanceStatusSchema,
    InstanceStatusList: InstanceStatusListSchema,
    InstanceType: InstanceTypeSchema,
    InstanceTypeList: InstanceTypeListSchema,
    InstancesList: InstancesListSchema,
    InvalidComputePlatformException: InvalidComputePlatformExceptionSchema,
    InvalidDeploymentIdException: InvalidDeploymentIdExceptionSchema,
    InvalidDeploymentInstanceTypeException: InvalidDeploymentInstanceTypeExceptionSchema,
    InvalidInstanceStatusException: InvalidInstanceStatusExceptionSchema,
    InvalidInstanceTypeException: InvalidInstanceTypeExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidTargetFilterNameException: InvalidTargetFilterNameExceptionSchema,
    ListDeploymentInstancesInput: ListDeploymentInstancesInputSchema,
    ListDeploymentInstancesOutput: ListDeploymentInstancesOutputSchema,
    NextToken: NextTokenSchema,
  })
  .post(
    '/#X-Amz-Target=CodeDeploy_20141006.ListDeploymentInstances',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetCodedeploy20141006ListdeploymentinstancesModel.ListDeploymentInstancesQuery,
      headers:
        XAmzTargetCodedeploy20141006ListdeploymentinstancesModel.ListDeploymentInstancesHeaders,
      body: 'ListDeploymentInstancesInput',
      response: {
        200: 'ListDeploymentInstancesOutput',
        480: 'DeploymentIdRequiredException',
        481: 'DeploymentDoesNotExistException',
        482: 'DeploymentNotStartedException',
        483: 'InvalidNextTokenException',
        484: 'InvalidDeploymentIdException',
        485: 'InvalidInstanceStatusException',
        486: 'InvalidInstanceTypeException',
        487: 'InvalidDeploymentInstanceTypeException',
        488: 'InvalidTargetFilterNameException',
        489: 'InvalidComputePlatformException',
      },
      detail: {
        tags: [],
        description:
          '<note> <p> The newer <code>BatchGetDeploymentTargets</code> should be used instead because it works with all compute types. <code>ListDeploymentInstances</code> throws an exception if it is used with a compute platform other than EC2/On-premises or Lambda. </p> </note> <p> Lists the instance for a deployment associated with the IAM user or Amazon Web Services account. </p>',
        operationId: 'ListDeploymentInstances',
      },
    },
  )
