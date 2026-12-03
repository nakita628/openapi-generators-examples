import { Elysia, t } from 'elysia'
import {
  ResourceNotFoundExceptionSchema,
  StringSchema,
  UpdateRdsDbInstanceRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218UpdaterdsdbinstanceModel } from './model'

export const xAmzTargetOpsworks20130218Updaterdsdbinstance = new Elysia()
  .model({
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    UpdateRdsDbInstanceRequest: UpdateRdsDbInstanceRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.UpdateRdsDbInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218UpdaterdsdbinstanceModel.UpdateRdsDbInstanceHeaders,
    body: 'UpdateRdsDbInstanceRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Updates an Amazon RDS instance.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'UpdateRdsDbInstance',
    },
  })
