import { Elysia } from 'elysia'
import {
  CreateDeploymentRequestSchema,
  CreateDeploymentResultSchema,
  DeploymentCommandSchema,
  DeploymentCommandArgsSchema,
  DeploymentCommandNameSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringsSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218CreatedeploymentModel } from './model'

export const xAmzTargetOpsworks20130218Createdeployment = new Elysia()
  .model({
    CreateDeploymentRequest: CreateDeploymentRequestSchema,
    CreateDeploymentResult: CreateDeploymentResultSchema,
    DeploymentCommand: DeploymentCommandSchema,
    DeploymentCommandArgs: DeploymentCommandArgsSchema,
    DeploymentCommandName: DeploymentCommandNameSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Strings: StringsSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.CreateDeployment', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218CreatedeploymentModel.CreateDeploymentHeaders,
    body: 'CreateDeploymentRequest',
    response: {
      200: 'CreateDeploymentResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Runs deployment or stack commands. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingapps-deploying.html">Deploying Apps</a> and <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-commands.html">Run Stack Commands</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Deploy or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'CreateDeployment',
    },
  })
