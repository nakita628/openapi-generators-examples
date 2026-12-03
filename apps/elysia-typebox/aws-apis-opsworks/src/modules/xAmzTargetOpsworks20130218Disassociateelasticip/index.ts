import { Elysia, t } from 'elysia'
import {
  DisassociateElasticIpRequestSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218DisassociateelasticipModel } from './model'

export const xAmzTargetOpsworks20130218Disassociateelasticip = new Elysia()
  .model({
    DisassociateElasticIpRequest: DisassociateElasticIpRequestSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.DisassociateElasticIp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218DisassociateelasticipModel.DisassociateElasticIpHeaders,
    body: 'DisassociateElasticIpRequest',
    response: { 200: t.Void(), 480: 'ValidationException', 481: 'ResourceNotFoundException' },
    detail: {
      tags: [],
      description:
        '<p>Disassociates an Elastic IP address from its instance. The address remains registered with the stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'DisassociateElasticIp',
    },
  })
