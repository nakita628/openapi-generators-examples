import { Elysia, t } from 'elysia'
import {
  ArchitectureSchema,
  AutoScalingTypeSchema,
  BooleanSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  StringsSchema,
  UpdateInstanceRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218UpdateinstanceModel } from './model'

export const xAmzTargetOpsworks20130218Updateinstance = new Elysia()
  .model({
    Architecture: ArchitectureSchema,
    AutoScalingType: AutoScalingTypeSchema,
    Boolean: BooleanSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    Strings: StringsSchema,
    UpdateInstanceRequest: UpdateInstanceRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.UpdateInstance', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218UpdateinstanceModel.UpdateInstanceHeaders,
    body: 'UpdateInstanceRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Updates a specified instance.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'UpdateInstance',
    },
  })
