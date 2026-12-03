import { Elysia } from 'elysia'
import {
  RegisterEcsClusterRequestSchema,
  RegisterEcsClusterResultSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218RegisterecsclusterModel } from './model'

export const xAmzTargetOpsworks20130218Registerecscluster = new Elysia()
  .model({
    RegisterEcsClusterRequest: RegisterEcsClusterRequestSchema,
    RegisterEcsClusterResult: RegisterEcsClusterResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218RegisterecsclusterModel.RegisterEcsClusterHeaders,
    body: 'RegisterEcsClusterRequest',
    response: {
      200: 'RegisterEcsClusterResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Registers a specified Amazon ECS cluster with a stack. You can register only one cluster with a stack. A cluster can be registered with only one stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-ecscluster.html"> Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html"> Managing User Permissions</a>.</p>',
      operationId: 'RegisterEcsCluster',
    },
  })
