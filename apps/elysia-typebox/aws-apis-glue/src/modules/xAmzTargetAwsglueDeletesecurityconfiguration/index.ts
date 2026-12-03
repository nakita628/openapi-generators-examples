import { Elysia } from 'elysia'
import {
  DeleteSecurityConfigurationRequestSchema,
  DeleteSecurityConfigurationResponseSchema,
  EntityNotFoundExceptionSchema,
  InternalServiceExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueDeletesecurityconfigurationModel } from './model'

export const xAmzTargetAwsglueDeletesecurityconfiguration = new Elysia()
  .model({
    DeleteSecurityConfigurationRequest: DeleteSecurityConfigurationRequestSchema,
    DeleteSecurityConfigurationResponse: DeleteSecurityConfigurationResponseSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.DeleteSecurityConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueDeletesecurityconfigurationModel.DeleteSecurityConfigurationHeaders,
    body: 'DeleteSecurityConfigurationRequest',
    response: {
      200: 'DeleteSecurityConfigurationResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'InternalServiceException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Deletes a specified security configuration.',
      operationId: 'DeleteSecurityConfiguration',
    },
  })
