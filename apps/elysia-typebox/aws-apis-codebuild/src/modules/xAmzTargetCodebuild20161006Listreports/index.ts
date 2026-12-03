import { Elysia } from 'elysia'
import {
  InvalidInputExceptionSchema,
  ListReportsInputSchema,
  ListReportsOutputSchema,
  NonEmptyStringSchema,
  PageSizeSchema,
  ReportArnsSchema,
  ReportFilterSchema,
  ReportStatusTypeSchema,
  SortOrderTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006ListreportsModel } from './model'

export const xAmzTargetCodebuild20161006Listreports = new Elysia()
  .model({
    InvalidInputException: InvalidInputExceptionSchema,
    ListReportsInput: ListReportsInputSchema,
    ListReportsOutput: ListReportsOutputSchema,
    NonEmptyString: NonEmptyStringSchema,
    PageSize: PageSizeSchema,
    ReportArns: ReportArnsSchema,
    ReportFilter: ReportFilterSchema,
    ReportStatusType: ReportStatusTypeSchema,
    SortOrderType: SortOrderTypeSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.ListReports', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetCodebuild20161006ListreportsModel.ListReportsQuery,
    headers: XAmzTargetCodebuild20161006ListreportsModel.ListReportsHeaders,
    body: 'ListReportsInput',
    response: { 200: 'ListReportsOutput', 480: 'InvalidInputException' },
    detail: {
      tags: [],
      description:
        ' Returns a list of ARNs for the reports in the current Amazon Web Services account. ',
      operationId: 'ListReports',
    },
  })
