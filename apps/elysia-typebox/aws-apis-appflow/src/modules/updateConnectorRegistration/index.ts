import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  ConnectorAuthenticationExceptionSchema,
  ConnectorServerExceptionSchema,
  InternalServerExceptionSchema,
  LambdaConnectorProvisioningConfigSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateConnectorRegistrationResponseSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { UpdateConnectorRegistrationModel } from './model'

export const updateConnectorRegistration = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    ConnectorAuthenticationException: ConnectorAuthenticationExceptionSchema,
    ConnectorServerException: ConnectorServerExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    LambdaConnectorProvisioningConfig: LambdaConnectorProvisioningConfigSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateConnectorRegistrationResponse: UpdateConnectorRegistrationResponseSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/update-connector-registration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdateConnectorRegistrationModel.UpdateConnectorRegistrationHeaders,
    body: UpdateConnectorRegistrationModel.UpdateConnectorRegistrationBody,
    response: {
      200: 'UpdateConnectorRegistrationResponse',
      480: 'ValidationException',
      481: 'ConflictException',
      482: 'AccessDeniedException',
      483: 'ResourceNotFoundException',
      484: 'ServiceQuotaExceededException',
      485: 'ThrottlingException',
      486: 'InternalServerException',
      487: 'ConnectorServerException',
      488: 'ConnectorAuthenticationException',
    },
    detail: {
      tags: [],
      description:
        "<p>Updates a custom connector that you've previously registered. This operation updates the connector with one of the following:</p> <ul> <li> <p>The latest version of the AWS Lambda function that's assigned to the connector</p> </li> <li> <p>A new AWS Lambda function that you specify</p> </li> </ul>",
      operationId: 'UpdateConnectorRegistration',
    },
  })
