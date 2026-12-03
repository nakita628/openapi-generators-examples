import { Elysia, t } from 'elysia'
import {
  ResourceNotFoundExceptionSchema,
  StartInstanceRequestSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218StartinstanceModel } from './model'

export const xAmzTargetOpsworks20130218Startinstance = new Elysia()
  .model({
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    StartInstanceRequest: StartInstanceRequestSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.StartInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218StartinstanceModel.StartInstanceHeaders,
    body: 'StartInstanceRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Starts a specified instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-starting.html">Starting, Stopping, and Rebooting Instances</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'StartInstance',
    },
  })
