import { Elysia } from 'elysia'
import {
  ArnSchema,
  FlowTemplateSummariesSchema,
  FlowTemplateSummarySchema,
  GetFlowTemplateRevisionsRequestSchema,
  GetFlowTemplateRevisionsResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UrnSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceGetflowtemplaterevisionsModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceGetflowtemplaterevisions = new Elysia()
  .model({
    Arn: ArnSchema,
    FlowTemplateSummaries: FlowTemplateSummariesSchema,
    FlowTemplateSummary: FlowTemplateSummarySchema,
    GetFlowTemplateRevisionsRequest: GetFlowTemplateRevisionsRequestSchema,
    GetFlowTemplateRevisionsResponse: GetFlowTemplateRevisionsResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Urn: UrnSchema,
    Version: VersionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetFlowTemplateRevisions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetIotthingsgraphfrontendserviceGetflowtemplaterevisionsModel.GetFlowTemplateRevisionsQuery,
      headers:
        XAmzTargetIotthingsgraphfrontendserviceGetflowtemplaterevisionsModel.GetFlowTemplateRevisionsHeaders,
      body: 'GetFlowTemplateRevisionsRequest',
      response: {
        200: 'GetFlowTemplateRevisionsResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalFailureException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          "Gets revisions of the specified workflow. Only the last 100 revisions are stored. If the workflow has been deprecated, this action will return revisions that occurred before the deprecation. This action won't work for workflows that have been deleted.",
        operationId: 'GetFlowTemplateRevisions',
      },
    },
  )
