import { Elysia } from 'elysia'
import {
  ArnSchema,
  GetSystemTemplateRevisionsRequestSchema,
  GetSystemTemplateRevisionsResponseSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  SystemTemplateSummariesSchema,
  SystemTemplateSummarySchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UrnSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceGetsystemtemplaterevisionsModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceGetsystemtemplaterevisions = new Elysia()
  .model({
    Arn: ArnSchema,
    GetSystemTemplateRevisionsRequest: GetSystemTemplateRevisionsRequestSchema,
    GetSystemTemplateRevisionsResponse: GetSystemTemplateRevisionsResponseSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SystemTemplateSummaries: SystemTemplateSummariesSchema,
    SystemTemplateSummary: SystemTemplateSummarySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Urn: UrnSchema,
    Version: VersionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.GetSystemTemplateRevisions',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetIotthingsgraphfrontendserviceGetsystemtemplaterevisionsModel.GetSystemTemplateRevisionsQuery,
      headers:
        XAmzTargetIotthingsgraphfrontendserviceGetsystemtemplaterevisionsModel.GetSystemTemplateRevisionsHeaders,
      body: 'GetSystemTemplateRevisionsRequest',
      response: {
        200: 'GetSystemTemplateRevisionsResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalFailureException',
        483: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          "Gets revisions made to the specified system template. Only the previous 100 revisions are stored. If the system has been deprecated, this action will return the revisions that occurred before its deprecation. This action won't work with systems that have been deleted.",
        operationId: 'GetSystemTemplateRevisions',
      },
    },
  )
