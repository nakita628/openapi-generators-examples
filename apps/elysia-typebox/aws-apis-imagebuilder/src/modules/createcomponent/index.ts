import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  ClientTokenSchema,
  ComponentBuildVersionArnSchema,
  CreateComponentResponseSchema,
  ForbiddenExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidVersionNumberExceptionSchema,
  NonEmptyStringSchema,
  OsVersionSchema,
  ResourceInUseExceptionSchema,
  ServiceExceptionSchema,
  ServiceQuotaExceededExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagValueSchema,
} from '../../components/schemas'
import { CreatecomponentModel } from './model'

export const createcomponent = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    ClientToken: ClientTokenSchema,
    ComponentBuildVersionArn: ComponentBuildVersionArnSchema,
    CreateComponentResponse: CreateComponentResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidVersionNumberException: InvalidVersionNumberExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    OsVersion: OsVersionSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagValue: TagValueSchema,
  })
  .put('/CreateComponent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CreatecomponentModel.CreateComponentHeaders,
    body: CreatecomponentModel.CreateComponentBody,
    response: {
      200: 'CreateComponentResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'ServiceUnavailableException',
      483: 'InvalidRequestException',
      484: 'IdempotentParameterMismatchException',
      485: 'ForbiddenException',
      486: 'CallRateLimitExceededException',
      487: 'InvalidVersionNumberException',
      488: 'ResourceInUseException',
      489: 'InvalidParameterCombinationException',
      490: 'ServiceQuotaExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new component that can be used to build, validate, test, and assess your image. The component is based on a YAML document that you specify using exactly one of the following methods:</p> <ul> <li> <p>Inline, using the <code>data</code> property in the request body.</p> </li> <li> <p>A URL that points to a YAML document file stored in Amazon S3, using the <code>uri</code> property in the request body.</p> </li> </ul>',
      operationId: 'CreateComponent',
    },
  })
