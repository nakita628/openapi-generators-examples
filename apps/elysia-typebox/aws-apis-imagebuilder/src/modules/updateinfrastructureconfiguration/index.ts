import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  ClientTokenSchema,
  ForbiddenExceptionSchema,
  HttpPutResponseHopLimitSchema,
  HttpTokensSchema,
  IdempotentParameterMismatchExceptionSchema,
  InfrastructureConfigurationArnSchema,
  InstanceTypeSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceInUseExceptionSchema,
  S3LogsSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagValueSchema,
  UpdateInfrastructureConfigurationResponseSchema,
} from '../../components/schemas'
import { UpdateinfrastructureconfigurationModel } from './model'

export const updateinfrastructureconfiguration = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    ClientToken: ClientTokenSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    HttpPutResponseHopLimit: HttpPutResponseHopLimitSchema,
    HttpTokens: HttpTokensSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InfrastructureConfigurationArn: InfrastructureConfigurationArnSchema,
    InstanceType: InstanceTypeSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    S3Logs: S3LogsSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagValue: TagValueSchema,
    UpdateInfrastructureConfigurationResponse: UpdateInfrastructureConfigurationResponseSchema,
  })
  .put('/UpdateInfrastructureConfiguration', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: UpdateinfrastructureconfigurationModel.UpdateInfrastructureConfigurationHeaders,
    body: UpdateinfrastructureconfigurationModel.UpdateInfrastructureConfigurationBody,
    response: {
      200: 'UpdateInfrastructureConfigurationResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'ServiceUnavailableException',
      483: 'InvalidRequestException',
      484: 'IdempotentParameterMismatchException',
      485: 'ForbiddenException',
      486: 'CallRateLimitExceededException',
      487: 'ResourceInUseException',
    },
    detail: {
      tags: [],
      description:
        'Updates a new infrastructure configuration. An infrastructure configuration defines the environment in which your image will be built and tested.',
      operationId: 'UpdateInfrastructureConfiguration',
    },
  })
