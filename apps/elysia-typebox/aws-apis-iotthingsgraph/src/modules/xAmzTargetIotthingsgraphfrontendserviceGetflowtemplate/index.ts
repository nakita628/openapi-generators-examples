import { Elysia } from 'elysia'
import {
  ArnSchema,
  DefinitionDocumentSchema,
  DefinitionLanguageSchema,
  DefinitionTextSchema,
  FlowTemplateDescriptionSchema,
  FlowTemplateSummarySchema,
  GetFlowTemplateRequestSchema,
  GetFlowTemplateResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UrnSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceGetflowtemplateModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceGetflowtemplate = new Elysia()
  .model({
    Arn: ArnSchema,
    DefinitionDocument: DefinitionDocumentSchema,
    DefinitionLanguage: DefinitionLanguageSchema,
    DefinitionText: DefinitionTextSchema,
    FlowTemplateDescription: FlowTemplateDescriptionSchema,
    FlowTemplateSummary: FlowTemplateSummarySchema,
    GetFlowTemplateRequest: GetFlowTemplateRequestSchema,
    GetFlowTemplateResponse: GetFlowTemplateResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Urn: UrnSchema,
    Version: VersionSchema,
  })
  .post('/#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplate', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetIotthingsgraphfrontendserviceGetflowtemplateModel.GetFlowTemplateHeaders,
    body: 'GetFlowTemplateRequest',
    response: {
      200: 'GetFlowTemplateResponse',
      480: 'InvalidRequestException',
      481: 'ThrottlingException',
      482: 'InternalFailureException',
      483: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        'Gets the latest version of the <code>DefinitionDocument</code> and <code>FlowTemplateSummary</code> for the specified workflow.',
      operationId: 'GetFlowTemplate',
    },
  })
