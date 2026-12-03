import { Elysia } from 'elysia'
import {
  GrantAccessRequestSchema,
  GrantAccessResultSchema,
  IntegerSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TemporaryCredentialSchema,
  ValidForInMinutesSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworks20130218GrantaccessModel } from './model'

export const xAmzTargetOpsworks20130218Grantaccess = new Elysia()
  .model({
    GrantAccessRequest: GrantAccessRequestSchema,
    GrantAccessResult: GrantAccessResultSchema,
    Integer: IntegerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    TemporaryCredential: TemporaryCredentialSchema,
    ValidForInMinutes: ValidForInMinutesSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorks_20130218.GrantAccess', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetOpsworks20130218GrantaccessModel.GrantAccessHeaders,
    body: 'GrantAccessRequest',
    response: {
      200: 'GrantAccessResult',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<note> <p>This action can be used only with Windows stacks.</p> </note> <p>Grants RDP access to a Windows instance for a specified time period.</p>',
      operationId: 'GrantAccess',
    },
  })
