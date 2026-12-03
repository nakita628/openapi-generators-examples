import { Elysia, t } from 'elysia'
import {
  RegisterRdsDbInstanceRequestSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218RegisterrdsdbinstanceModel } from './model'

export const xAmzTargetOpsworks20130218Registerrdsdbinstance = new Elysia()
  .model({
    RegisterRdsDbInstanceRequest: RegisterRdsDbInstanceRequestSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218RegisterrdsdbinstanceModel.RegisterRdsDbInstanceHeaders,
    body: 'RegisterRdsDbInstanceRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Registers an Amazon RDS instance with a stack.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'RegisterRdsDbInstance',
    },
  })
