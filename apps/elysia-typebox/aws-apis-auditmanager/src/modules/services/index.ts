import { Elysia } from 'elysia'
import {
  AWSServiceNameSchema,
  AccessDeniedExceptionSchema,
  GetServicesInScopeResponseSchema,
  InternalServerExceptionSchema,
  NonEmptyStringSchema,
  ServiceMetadataSchema,
  ServiceMetadataListSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ServicesModel } from './model'

export const services = new Elysia()
  .model({
    AWSServiceName: AWSServiceNameSchema,
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetServicesInScopeResponse: GetServicesInScopeResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    ServiceMetadata: ServiceMetadataSchema,
    ServiceMetadataList: ServiceMetadataListSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/services', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ServicesModel.GetServicesInScopeHeaders,
    response: {
      200: 'GetServicesInScopeResponse',
      480: 'AccessDeniedException',
      481: 'ValidationException',
      482: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of all of the Amazon Web Services that you can choose to include in your assessment. When you <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_CreateAssessment.html">create an assessment</a>, specify which of these services you want to include to narrow the assessment\'s <a href="https://docs.aws.amazon.com/audit-manager/latest/APIReference/API_Scope.html">scope</a>.',
      operationId: 'GetServicesInScope',
    },
  })
