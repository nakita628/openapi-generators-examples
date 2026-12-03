import { Elysia } from 'elysia'
import {
  ArnSchema,
  DefinitionDocumentSchema,
  DefinitionLanguageSchema,
  DefinitionTextSchema,
  FlowTemplateSummarySchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateFlowTemplateRequestSchema,
  UpdateFlowTemplateResponseSchema,
  UrnSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceUpdateflowtemplateModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceUpdateflowtemplate = new Elysia()
  .model({
    Arn: ArnSchema,
    DefinitionDocument: DefinitionDocumentSchema,
    DefinitionLanguage: DefinitionLanguageSchema,
    DefinitionText: DefinitionTextSchema,
    FlowTemplateSummary: FlowTemplateSummarySchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateFlowTemplateRequest: UpdateFlowTemplateRequestSchema,
    UpdateFlowTemplateResponse: UpdateFlowTemplateResponseSchema,
    Urn: UrnSchema,
    Version: VersionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UpdateFlowTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceUpdateflowtemplateModel.UpdateFlowTemplateHeaders,
      body: 'UpdateFlowTemplateRequest',
      response: {
        200: 'UpdateFlowTemplateResponse',
        480: 'InvalidRequestException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'InternalFailureException',
      },
      detail: {
        tags: [],
        description:
          "Updates the specified workflow. All deployed systems and system instances that use the workflow will see the changes in the flow when it is redeployed. If you don't want this behavior, copy the workflow (creating a new workflow with a different ID), and update the copy. The workflow can contain only entities in the specified namespace. ",
        operationId: 'UpdateFlowTemplate',
      },
    },
  )
