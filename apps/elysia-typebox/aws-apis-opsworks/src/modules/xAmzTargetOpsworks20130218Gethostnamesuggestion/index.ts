import { Elysia } from 'elysia'
import {
  GetHostnameSuggestionRequestSchema,
  GetHostnameSuggestionResultSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218GethostnamesuggestionModel } from './model'

export const xAmzTargetOpsworks20130218Gethostnamesuggestion = new Elysia()
  .model({
    GetHostnameSuggestionRequest: GetHostnameSuggestionRequestSchema,
    GetHostnameSuggestionResult: GetHostnameSuggestionResultSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218GethostnamesuggestionModel.GetHostnameSuggestionHeaders,
    body: 'GetHostnameSuggestionRequest',
    response: {
      200: 'GetHostnameSuggestionResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p>Gets a generated host name for the specified layer, based on the current host name theme.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
      operationId: 'GetHostnameSuggestion',
    },
  })
