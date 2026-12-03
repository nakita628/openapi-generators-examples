import { Elysia } from 'elysia'
import {
  ArnSchema,
  DefinitionDocumentSchema,
  DefinitionLanguageSchema,
  DefinitionTextSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  ResourceNotFoundExceptionSchema,
  SystemTemplateSummarySchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UpdateSystemTemplateRequestSchema,
  UpdateSystemTemplateResponseSchema,
  UrnSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceUpdatesystemtemplateModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceUpdatesystemtemplate = new Elysia()
  .model({
    Arn: ArnSchema,
    DefinitionDocument: DefinitionDocumentSchema,
    DefinitionLanguage: DefinitionLanguageSchema,
    DefinitionText: DefinitionTextSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SystemTemplateSummary: SystemTemplateSummarySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    UpdateSystemTemplateRequest: UpdateSystemTemplateRequestSchema,
    UpdateSystemTemplateResponse: UpdateSystemTemplateResponseSchema,
    Urn: UrnSchema,
    Version: VersionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.UpdateSystemTemplate',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetIotthingsgraphfrontendserviceUpdatesystemtemplateModel.UpdateSystemTemplateHeaders,
      body: 'UpdateSystemTemplateRequest',
      response: {
        200: 'UpdateSystemTemplateResponse',
        480: 'InvalidRequestException',
        481: 'ResourceNotFoundException',
        482: 'ThrottlingException',
        483: 'InternalFailureException',
      },
      detail: {
        tags: [],
        description:
          "Updates the specified system. You don't need to run this action after updating a workflow. Any deployment that uses the system will see the changes in the system when it is redeployed.",
        operationId: 'UpdateSystemTemplate',
      },
    },
  )
