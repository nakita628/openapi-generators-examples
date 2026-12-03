import { Elysia, t } from 'elysia'
import {
  DeregisterRdsDbInstanceRequestSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DeregisterrdsdbinstanceModel } from './model'

export const xAmzTargetOpsworks20130218Deregisterrdsdbinstance = new Elysia()
  .model({
    DeregisterRdsDbInstanceRequest: DeregisterRdsDbInstanceRequestSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DeregisterrdsdbinstanceModel.DeregisterRdsDbInstanceHeaders,
    body: 'DeregisterRdsDbInstanceRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Deregisters an Amazon RDS instance.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DeregisterRdsDbInstance',
    },
  })
