import { Elysia } from 'elysia'
import {
  ArnSchema,
  CreateFlowTemplateRequestSchema,
  CreateFlowTemplateResponseSchema,
  DefinitionDocumentSchema,
  DefinitionLanguageSchema,
  DefinitionTextSchema,
  FlowTemplateSummarySchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  ResourceAlreadyExistsExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UrnSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceCreateflowtemplateModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceCreateflowtemplate = new Elysia()
  .model({
    Arn: ArnSchema,
    CreateFlowTemplateRequest: CreateFlowTemplateRequestSchema,
    CreateFlowTemplateResponse: CreateFlowTemplateResponseSchema,
    DefinitionDocument: DefinitionDocumentSchema,
    DefinitionLanguage: DefinitionLanguageSchema,
    DefinitionText: DefinitionTextSchema,
    FlowTemplateSummary: FlowTemplateSummarySchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ResourceAlreadyExistsException: ResourceAlreadyExistsExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Urn: UrnSchema,
    Version: VersionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.CreateFlowTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceCreateflowtemplateModel.CreateFlowTemplateHeaders,
      body: 'CreateFlowTemplateRequest',
      response: {
        200: 'CreateFlowTemplateResponse',
        480: 'InvalidRequestException',
        481: 'ResourceAlreadyExistsException',
        482: 'ThrottlingException',
        483: 'LimitExceededException',
        484: 'InternalFailureException',
      },
      detail: {
        tags: [],
        description:
          "Creates a workflow template. Workflows can be created only in the user's namespace. (The public namespace contains only entities.) The workflow can contain only entities in the specified namespace. The workflow is validated against the entities in the latest version of the user's namespace unless another namespace version is specified in the request.",
        operationId: 'CreateFlowTemplate',
      },
    },
  )
