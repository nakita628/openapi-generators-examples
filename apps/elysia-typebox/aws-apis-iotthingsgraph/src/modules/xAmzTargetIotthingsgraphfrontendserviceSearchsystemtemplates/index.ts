import { Elysia } from 'elysia'
import {
  ArnSchema,
  InternalFailureExceptionSchema,
  InvalidRequestExceptionSchema,
  MaxResultsSchema,
  NextTokenSchema,
  SearchSystemTemplatesRequestSchema,
  SearchSystemTemplatesResponseSchema,
  SystemTemplateFilterSchema,
  SystemTemplateFilterNameSchema,
  SystemTemplateFilterValueSchema,
  SystemTemplateFilterValuesSchema,
  SystemTemplateFiltersSchema,
  SystemTemplateSummariesSchema,
  SystemTemplateSummarySchema,
  ThrottlingExceptionSchema,
  TimestampSchema,
  UrnSchema,
  VersionSchema,
} from '../../components/schemas'
import { XAmzTargetIotthingsgraphfrontendserviceSearchsystemtemplatesModel } from './model'

export const xAmzTargetIotthingsgraphfrontendserviceSearchsystemtemplates = new Elysia()
  .model({
    Arn: ArnSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    SearchSystemTemplatesRequest: SearchSystemTemplatesRequestSchema,
    SearchSystemTemplatesResponse: SearchSystemTemplatesResponseSchema,
    SystemTemplateFilter: SystemTemplateFilterSchema,
    SystemTemplateFilterName: SystemTemplateFilterNameSchema,
    SystemTemplateFilterValue: SystemTemplateFilterValueSchema,
    SystemTemplateFilterValues: SystemTemplateFilterValuesSchema,
    SystemTemplateFilters: SystemTemplateFiltersSchema,
    SystemTemplateSummaries: SystemTemplateSummariesSchema,
    SystemTemplateSummary: SystemTemplateSummarySchema,
    ThrottlingException: ThrottlingExceptionSchema,
    Timestamp: TimestampSchema,
    Urn: UrnSchema,
    Version: VersionSchema,
  })
  .post(
    '/#X-Amz-Target=IotThingsGraphFrontEndService.SearchSystemTemplates',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetIotthingsgraphfrontendserviceSearchsystemtemplatesModel.SearchSystemTemplatesQuery,
      headers:
        XAmzTargetIotthingsgraphfrontendserviceSearchsystemtemplatesModel.SearchSystemTemplatesHeaders,
      body: 'SearchSystemTemplatesRequest',
      response: {
        200: 'SearchSystemTemplatesResponse',
        480: 'InvalidRequestException',
        481: 'ThrottlingException',
        482: 'InternalFailureException',
      },
      detail: {
        tags: [],
        description:
          "Searches for summary information about systems in the user's account. You can filter by the ID of a workflow to return only systems that use the specified workflow.",
        operationId: 'SearchSystemTemplates',
      },
    },
  )
