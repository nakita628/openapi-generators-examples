import { Elysia, t } from 'elysia'
import {
  ResourceNotFoundExceptionSchema,
  StartStackRequestSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218StartstackModel } from './model'

export const xAmzTargetOpsworks20130218Startstack = new Elysia()
  .model({
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StartStackRequest: StartStackRequestSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.StartStack', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218StartstackModel.StartStackHeaders,
    body: 'StartStackRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Starts a stack\'s instances.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'StartStack',
    },
  })
