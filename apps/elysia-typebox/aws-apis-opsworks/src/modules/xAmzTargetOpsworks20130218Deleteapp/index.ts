import { Elysia, t } from 'elysia'
import {
  DeleteAppRequestSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DeleteappModel } from './model'

export const xAmzTargetOpsworks20130218Deleteapp = new Elysia()
  .model({
    DeleteAppRequest: DeleteAppRequestSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DeleteApp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DeleteappModel.DeleteAppHeaders,
    body: 'DeleteAppRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Deletes a specified app.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DeleteApp',
    },
  })
