import { Elysia } from 'elysia'
import {
  ArnSchema,
  FlowTemplateFilterSchema,
  FlowTemplateFilterNameSchema,
  FlowTemplateFilterValueSchema,
  FlowTemplateFilterValuesSchema,
  FlowTemplateFiltersSchema,
  FlowTemplateSummariesSchema,
  FlowTemplateSummarySchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  MaxResultsSchema,
  NextTokenSchema,
  SearchFlowTemplatesRequestSchema,
  SearchFlowTemplatesResponseSchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UrnSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceSearchflowtemplatesModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceSearchflowtemplates = new Elysia()
  .model({
    Arn: ArnSchema,
    FlowTemplateFilter: FlowTemplateFilterSchema,
    FlowTemplateFilterName: FlowTemplateFilterNameSchema,
    FlowTemplateFilterValue: FlowTemplateFilterValueSchema,
    FlowTemplateFilterValues: FlowTemplateFilterValuesSchema,
    FlowTemplateFilters: FlowTemplateFiltersSchema,
    FlowTemplateSummaries: FlowTemplateSummariesSchema,
    FlowTemplateSummary: FlowTemplateSummarySchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    SearchFlowTemplatesRequest: SearchFlowTemplatesRequestSchema,
    SearchFlowTemplatesResponse: SearchFlowTemplatesResponseSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Urn: UrnSchema,
    Version: VersionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchFlowTemplates',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetIotthingsgraphfrontendserviceSearchflowtemplatesModel.SearchFlowTemplatesQuery,
      headers:
        XAmzTargetIotthingsgraphfrontendserviceSearchflowtemplatesModel.SearchFlowTemplatesHeaders,
      body: 'SearchFlowTemplatesRequest',
      response: {
        200: 'SearchFlowTemplatesResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalFailureException',
      },
      detail: {
        tags: [],
        description: 'Searches for summary information about workflows.',
        operationId: 'SearchFlowTemplates',
      },
    },
  )
