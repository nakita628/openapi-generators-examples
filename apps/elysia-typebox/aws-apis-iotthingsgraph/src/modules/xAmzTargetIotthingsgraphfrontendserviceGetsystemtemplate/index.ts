import { Elysia } from 'elysia'
import {
  ArnSchema,
  DefinitionDocumentSchema,
  DefinitionLanguageSchema,
  DefinitionTextSchema,
  GetSystemTemplateRequestSchema,
  GetSystemTemplateResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SystemTemplateDescriptionSchema,
  SystemTemplateSummarySchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UrnSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceGetsystemtemplateModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceGetsystemtemplate = new Elysia()
  .model({
    Arn: ArnSchema,
    DefinitionDocument: DefinitionDocumentSchema,
    DefinitionLanguage: DefinitionLanguageSchema,
    DefinitionText: DefinitionTextSchema,
    GetSystemTemplateRequest: GetSystemTemplateRequestSchema,
    GetSystemTemplateResponse: GetSystemTemplateResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SystemTemplateDescription: SystemTemplateDescriptionSchema,
    SystemTemplateSummary: SystemTemplateSummarySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Urn: UrnSchema,
    Version: VersionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceGetsystemtemplateModel.GetSystemTemplateHeaders,
      body: 'GetSystemTemplateRequest',
      response: {
        200: 'GetSystemTemplateResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalFailureException',
        483: 'ResourceNotFoundException',
      },
      detail: { tags: [], description: 'Gets a system.', operationId: 'GetSystemTemplate' },
    },
  )
