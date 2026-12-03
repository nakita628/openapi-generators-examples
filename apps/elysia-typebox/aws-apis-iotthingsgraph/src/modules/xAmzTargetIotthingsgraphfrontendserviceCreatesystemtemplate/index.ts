import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreateSystemTemplateRequestSchema,
  CreateSystemTemplateResponseSchema,
  DefinitionDocumentSchema,
  DefinitionLanguageSchema,
  DefinitionTextSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  SystemTemplateSummarySchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UrnSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceCreatesystemtemplateModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceCreatesystemtemplate = new Elysia()
  .model({
    Arn: ArnSchema,
    CreateSystemTemplateRequest: CreateSystemTemplateRequestSchema,
    CreateSystemTemplateResponse: CreateSystemTemplateResponseSchema,
    DefinitionDocument: DefinitionDocumentSchema,
    DefinitionLanguage: DefinitionLanguageSchema,
    DefinitionText: DefinitionTextSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    SystemTemplateSummary: SystemTemplateSummarySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Urn: UrnSchema,
    Version: VersionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateSystemTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceCreatesystemtemplateModel.CreateSystemTemplateHeaders,
      body: 'CreateSystemTemplateRequest',
      response: {
        200: 'CreateSystemTemplateResponse',
        480: 'InvalidRequestException',
        481: 'ResourceAlreadyExistsException',
        482: 'ThrottlingException',
        483: 'InternalFailureException',
      },
      detail: {
        tags: [],
        description:
          "Creates a system. The system is validated against the entities in the latest version of the user's namespace unless another namespace version is specified in the request.",
        operationId: 'CreateSystemTemplate',
      },
    },
  )
