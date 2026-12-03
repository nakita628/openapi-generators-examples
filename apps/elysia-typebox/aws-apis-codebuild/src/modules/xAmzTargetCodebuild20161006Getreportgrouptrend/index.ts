import { Elysia } from 'elysia'
import {
  GetReportGroupTrendInputSchema,
  GetReportGroupTrendOutputSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  PageSizeSchema,
  ReportGroupTrendFieldTypeSchema,
  ReportGroupTrendRawDataListSchema,
  ReportGroupTrendStatsSchema,
  ReportWithRawDataSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006GetreportgrouptrendModel } from './model'

export const xAmzTargetCodebuild20161006Getreportgrouptrend = new Elysia()
  .model({
    GetReportGroupTrendInput: GetReportGroupTrendInputSchema,
    GetReportGroupTrendOutput: GetReportGroupTrendOutputSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    PageSize: PageSizeSchema,
    ReportGroupTrendFieldType: ReportGroupTrendFieldTypeSchema,
    ReportGroupTrendRawDataList: ReportGroupTrendRawDataListSchema,
    ReportGroupTrendStats: ReportGroupTrendStatsSchema,
    ReportWithRawData: ReportWithRawDataSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.GetReportGroupTrend', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetCodebuild20161006GetreportgrouptrendModel.GetReportGroupTrendHeaders,
    body: 'GetReportGroupTrendInput',
    response: {
      200: 'GetReportGroupTrendOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: 'Analyzes and accumulates test report values for the specified test reports.',
      operationId: 'GetReportGroupTrend',
    },
  })
