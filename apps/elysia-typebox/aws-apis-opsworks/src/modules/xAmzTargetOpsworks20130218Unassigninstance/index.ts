import { Elysia, t } from 'elysia'
import {
  ResourceNotFoundExceptionSchema,
  StringSchema,
  UnassignInstanceRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218UnassigninstanceModel } from './model'

export const xAmzTargetOpsworks20130218Unassigninstance = new Elysia()
  .model({
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    UnassignInstanceRequest: UnassignInstanceRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.UnassignInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218UnassigninstanceModel.UnassignInstanceHeaders,
    body: 'UnassignInstanceRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Unassigns a registered instance from all layers that are using the instance. The instance remains in the stack as an unassigned instance, and can be assigned to another layer as needed. You cannot use this action with instances that were created with AWS OpsWorks Stacks.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'UnassignInstance',
    },
  })
