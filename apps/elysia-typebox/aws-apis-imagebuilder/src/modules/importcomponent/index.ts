import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  ClientTokenSchema,
  ComponentBuildVersionArnSchema,
  ForbiddenExceptionSchema,
  IdempotentParameterMismatchExceptionSchema,
  ImportComponentResponseSchema,
  InvalidParameterCombinationExceptionSchema,
  InvalidRequestExceptionSchema,
  InvalidVersionNumberExceptionSchema,
  NonEmptyStringSchema,
  ResourceInUseExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
  TagValueSchema,
} from '../../components/schemas'
import { ImportcomponentModel } from './model'

export const importcomponent = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    ClientToken: ClientTokenSchema,
    ComponentBuildVersionArn: ComponentBuildVersionArnSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    IdempotentParameterMismatchException: IdempotentParameterMismatchExceptionSchema,
    ImportComponentResponse: ImportComponentResponseSchema,
    InvalidParameterCombinationException: InvalidParameterCombinationExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    InvalidVersionNumberException: InvalidVersionNumberExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceInUseException: ResourceInUseExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
    TagValue: TagValueSchema,
  })
  .put('/ImportComponent', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: ImportcomponentModel.ImportComponentHeaders,
    body: ImportcomponentModel.ImportComponentBody,
    response: {
      200: 'ImportComponentResponse',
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
    },
    detail: {
      tags: [],
      description: 'Imports a component and transforms its data into a component document.',
      operationId: 'ImportComponent',
    },
  })
