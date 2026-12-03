import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  GetSensitivityInspectionTemplateResponseSchema,
  InternalServerExceptionSchema,
  ListSensitivityInspectionTemplatesResponseSchema,
  ResourceNotFoundExceptionSchema,
  SensitivityInspectionTemplateExcludesSchema,
  SensitivityInspectionTemplateIdSchema,
  SensitivityInspectionTemplateIncludesSchema,
  SensitivityInspectionTemplatesEntrySchema,
  ServiceQuotaExceededExceptionSchema,
  ThrottlingExceptionSchema,
  UpdateSensitivityInspectionTemplateResponseSchema,
  ValidationExceptionSchema,
  ListOfSensitivityInspectionTemplatesEntrySchema,
  ListOfStringSchema,
  StringSchema,
} from '../../components/schemas'
import { TemplatesModel } from './model'

export const templates = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    GetSensitivityInspectionTemplateResponse: GetSensitivityInspectionTemplateResponseSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListSensitivityInspectionTemplatesResponse: ListSensitivityInspectionTemplatesResponseSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SensitivityInspectionTemplateExcludes: SensitivityInspectionTemplateExcludesSchema,
    SensitivityInspectionTemplateId: SensitivityInspectionTemplateIdSchema,
    SensitivityInspectionTemplateIncludes: SensitivityInspectionTemplateIncludesSchema,
    SensitivityInspectionTemplatesEntry: SensitivityInspectionTemplatesEntrySchema,
    ServiceQuotaExceededException: ServiceQuotaExceededExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    UpdateSensitivityInspectionTemplateResponse: UpdateSensitivityInspectionTemplateResponseSchema,
    ValidationException: ValidationExceptionSchema,
    ListOfSensitivityInspectionTemplatesEntry: ListOfSensitivityInspectionTemplatesEntrySchema,
    ListOfString: ListOfStringSchema,
    String: StringSchema,
  })
  .get('/templates/sensitivity-inspections/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.GetSensitivityInspectionTemplateParams,
    headers: TemplatesModel.GetSensitivityInspectionTemplateHeaders,
    response: {
      200: 'GetSensitivityInspectionTemplateResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'ValidationException',
      483: 'InternalServerException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        ' <p>Retrieves the settings for the sensitivity inspection template for an account.</p>',
      operationId: 'GetSensitivityInspectionTemplate',
    },
  })
  .put('/templates/sensitivity-inspections/:id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: TemplatesModel.UpdateSensitivityInspectionTemplateParams,
    headers: TemplatesModel.UpdateSensitivityInspectionTemplateHeaders,
    body: TemplatesModel.UpdateSensitivityInspectionTemplateBody,
    response: {
      200: 'UpdateSensitivityInspectionTemplateResponse',
      480: 'ResourceNotFoundException',
      481: 'ThrottlingException',
      482: 'ValidationException',
      483: 'InternalServerException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        ' <p>Updates the settings for the sensitivity inspection template for an account.</p>',
      operationId: 'UpdateSensitivityInspectionTemplate',
    },
  })
  .get('/templates/sensitivity-inspections', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: TemplatesModel.ListSensitivityInspectionTemplatesQuery,
    headers: TemplatesModel.ListSensitivityInspectionTemplatesHeaders,
    response: {
      200: 'ListSensitivityInspectionTemplatesResponse',
      480: 'ThrottlingException',
      481: 'ValidationException',
      482: 'InternalServerException',
      483: 'ServiceQuotaExceededException',
      484: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        ' <p>Retrieves a subset of information about the sensitivity inspection template for an account.</p>',
      operationId: 'ListSensitivityInspectionTemplates',
    },
  })
