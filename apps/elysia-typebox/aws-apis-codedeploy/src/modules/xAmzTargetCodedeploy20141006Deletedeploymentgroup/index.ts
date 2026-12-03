import { Elysia } from 'elysia'
import {
  ApplicationNameSchema,
  ApplicationNameRequiredExceptionSchema,
  AutoScalingGroupSchema,
  AutoScalingGroupHookSchema,
  AutoScalingGroupListSchema,
  AutoScalingGroupNameSchema,
  DeleteDeploymentGroupInputSchema,
  DeleteDeploymentGroupOutputSchema,
  DeploymentGroupNameSchema,
  DeploymentGroupNameRequiredExceptionSchema,
  InvalidApplicationNameExceptionSchema,
  InvalidDeploymentGroupNameExceptionSchema,
  InvalidRoleExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetCodedeploy20141006DeletedeploymentgroupModel } from './model'

export const xAmzTargetCodedeploy20141006Deletedeploymentgroup = new Elysia()
  .model({
    ApplicationName: ApplicationNameSchema,
    ApplicationNameRequiredException: ApplicationNameRequiredExceptionSchema,
    AutoScalingGroup: AutoScalingGroupSchema,
    AutoScalingGroupHook: AutoScalingGroupHookSchema,
    AutoScalingGroupList: AutoScalingGroupListSchema,
    AutoScalingGroupName: AutoScalingGroupNameSchema,
    DeleteDeploymentGroupInput: DeleteDeploymentGroupInputSchema,
    DeleteDeploymentGroupOutput: DeleteDeploymentGroupOutputSchema,
    DeploymentGroupName: DeploymentGroupNameSchema,
    DeploymentGroupNameRequiredException: DeploymentGroupNameRequiredExceptionSchema,
    InvalidApplicationNameException: InvalidApplicationNameExceptionSchema,
    InvalidDeploymentGroupNameException: InvalidDeploymentGroupNameExceptionSchema,
    InvalidRoleException: InvalidRoleExceptionSchema,
  })
  .post('/#X-Amz-Target=CodeDeploy_20141006.DeleteDeploymentGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodedeploy20141006DeletedeploymentgroupModel.DeleteDeploymentGroupHeaders,
    body: 'DeleteDeploymentGroupInput',
    response: {
      200: 'DeleteDeploymentGroupOutput',
      480: 'ApplicationNameRequiredException',
      481: 'InvalidApplicationNameException',
      482: 'DeploymentGroupNameRequiredException',
      483: 'InvalidDeploymentGroupNameException',
      484: 'InvalidRoleException',
    },
    detail: {
      tags: [],
      description: 'Deletes a deployment group.',
      operationId: 'DeleteDeploymentGroup',
    },
  })
