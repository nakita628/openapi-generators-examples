import { Elysia } from 'elysia'
import {
  CallRateLimitExceededExceptionSchema,
  ClientExceptionSchema,
  ComponentBuildVersionArnSchema,
  DeleteComponentResponseSchema,
  ForbiddenExceptionSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  ResourceDependencyExceptionSchema,
  ServiceExceptionSchema,
  ServiceUnavailableExceptionSchema,
} from '../../components/schemas'
import { DeletecomponentComponentbuildversionarnModel } from './model'

export const deletecomponentComponentbuildversionarn = new Elysia()
  .model({
    CallRateLimitExceededException: CallRateLimitExceededExceptionSchema,
    ClientException: ClientExceptionSchema,
    ComponentBuildVersionArn: ComponentBuildVersionArnSchema,
    DeleteComponentResponse: DeleteComponentResponseSchema,
    ForbiddenException: ForbiddenExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ResourceDependencyException: ResourceDependencyExceptionSchema,
    ServiceException: ServiceExceptionSchema,
    ServiceUnavailableException: ServiceUnavailableExceptionSchema,
  })
  .delete('/DeleteComponent#componentBuildVersionArn', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: DeletecomponentComponentbuildversionarnModel.DeleteComponentQuery,
    headers: DeletecomponentComponentbuildversionarnModel.DeleteComponentHeaders,
    response: {
      200: 'DeleteComponentResponse',
      480: 'ServiceException',
      481: 'ClientException',
      482: 'ServiceUnavailableException',
      483: 'InvalidRequestException',
      484: 'ForbiddenException',
      485: 'CallRateLimitExceededException',
      486: 'ResourceDependencyException',
    },
    detail: {
      tags: [],
      description: 'Deletes a component build version.',
      operationId: 'DeleteComponent',
    },
  })
