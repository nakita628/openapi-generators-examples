import { Elysia } from 'elysia'
import {
  DateTimeSchema,
  DeploymentSchema,
  DeploymentCommandSchema,
  DeploymentCommandArgsSchema,
  DeploymentCommandNameSchema,
  DeploymentsSchema,
  DescribeDeploymentsRequestSchema,
  DescribeDeploymentsResultSchema,
  IntegerSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DescribedeploymentsModel } from './model'

export const xAmzTargetOpsworks20130218Describedeployments = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    Deployment: DeploymentSchema,
    DeploymentCommand: DeploymentCommandSchema,
    DeploymentCommandArgs: DeploymentCommandArgsSchema,
    DeploymentCommandName: DeploymentCommandNameSchema,
    Deployments: DeploymentsSchema,
    DescribeDeploymentsRequest: DescribeDeploymentsRequestSchema,
    DescribeDeploymentsResult: DescribeDeploymentsResultSchema,
    Integer: IntegerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DescribeDeployments', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DescribedeploymentsModel.DescribeDeploymentsHeaders,
    body: 'DescribeDeploymentsRequest',
    response: {
      200: 'DescribeDeploymentsResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Requests a description of a specified set of deployments.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DescribeDeployments',
    },
  })
