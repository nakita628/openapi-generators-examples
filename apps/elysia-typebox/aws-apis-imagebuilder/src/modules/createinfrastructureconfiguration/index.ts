import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  ClientTokenSchema,
  CreateInfrastructureConfigurationResponseSchema,
  ForbiddenExceptionSchema,
  HttpPutResponseHopLimitSchema,
  HttpTokensSchema,
  IdempotentParameterMismatchExceptionSchema,
  InfrastructureConfigurationArnSchema,
  InstanceTypeSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceAlreadyExistsExceptionSchema,
  ResourceInUseExceptionSchema,
  S3LogsSchema,
  ServiceExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagValueSchema,
} from '../../components/schemas'
import { CreateinfrastructureconfigurationModel } from './model'

export const createinfrastructureconfiguration = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    ClientToken: ClientTokenSchema,
    CreateInfrastructureConfigurationResponse: CreateInfrastructureConfigurationResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    HttpPutResponseHopLimit: HttpPutResponseHopLimitSchema,
    HttpTokens: HttpTokensSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InfrastructureConfigurationArn: InfrastructureConfigurationArnSchema,
    InstanceType: InstanceTypeSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    S3Logs: S3LogsSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagValue: TagValueSchema,
  })
  .put('/CreateInfrastructureConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreateinfrastructureconfigurationModel.CreateInfrastructureConfigurationHeaders,
    body: CreateinfrastructureconfigurationModel.CreateInfrastructureConfigurationBody,
    response: {
      200: 'CreateInfrastructureConfigurationResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'ServiceUnavailableException',
      483: 'InvalidRequestException',
      484: 'IdempotentParameterMismatchException',
      485: 'ForbiddenException',
      486: 'CallRateLimitExceededException',
      487: 'ResourceInUseException',
      488: 'ResourceAlreadyExistsException',
      489: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        'Creates a new infrastructure configuration. An infrastructure configuration defines the environment in which your image will be built and tested.',
      operationId: 'CreateInfrastructureConfiguration',
    },
  })
