import { Elysia, t } from 'elysia'
import {
  ResourceNotFoundExceptionSchema,
  StringSchema,
  UpdateElasticIpRequestSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218UpdateelasticipModel } from './model'

export const xAmzTargetOpsworks20130218Updateelasticip = new Elysia()
  .model({
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    UpdateElasticIpRequest: UpdateElasticIpRequestSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218UpdateelasticipModel.UpdateElasticIpHeaders,
    body: 'UpdateElasticIpRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Updates a registered Elastic IP address\'s name. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'UpdateElasticIp',
    },
  })
