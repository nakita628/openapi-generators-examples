import { Elysia } from 'elysia'
import {
  ARNSchema,
  AccessDeniedExceptionSchema,
  ConflictExceptionSchema,
  ConnectorAuthenticationExceptionSchema,
  ConnectorServerExceptionSchema,
  InternalServerExceptionSchema,
  LambdaConnectorProvisioningConfigSchema,
  RegisterConnectorResponseSchema,
  ResourceNotFoundExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { RegisterConnectorModel } from './model'

export const registerConnector = new Elysia()
  .model({
    ARN: ARNSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    ConflictException: ConflictExceptionSchema,
    ConnectorAuthenticationException: ConnectorAuthenticationExceptionSchema,
    ConnectorServerException: ConnectorServerExceptionSchema,
    InternalServerException: InternalServerExceptionSchema,
    LambdaConnectorProvisioningConfig: LambdaConnectorProvisioningConfigSchema,
    RegisterConnectorResponse: RegisterConnectorResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/register-connector', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: RegisterConnectorModel.RegisterConnectorHeaders,
    body: RegisterConnectorModel.RegisterConnectorBody,
    response: {
      200: 'RegisterConnectorResponse',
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
        'Registers a new custom connector with your Amazon Web Services account. Before you can register the connector, you must deploy the associated AWS lambda function in your account.',
      operationId: 'RegisterConnector',
    },
  })
