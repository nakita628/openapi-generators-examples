import { Elysia } from 'elysia'
import {
  RegisterElasticIpRequestSchema,
  RegisterElasticIpResultSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218RegisterelasticipModel } from './model'

export const xAmzTargetOpsworks20130218Registerelasticip = new Elysia()
  .model({
    RegisterElasticIpRequest: RegisterElasticIpRequestSchema,
    RegisterElasticIpResult: RegisterElasticIpResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218RegisterelasticipModel.RegisterElasticIpHeaders,
    body: 'RegisterElasticIpRequest',
    response: {
      200: 'RegisterElasticIpResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Registers an Elastic IP address with a specified stack. An address can be registered with only one stack at a time. If the address is already registered, you must first deregister it by calling <a>DeregisterElasticIp</a>. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'RegisterElasticIp',
    },
  })
