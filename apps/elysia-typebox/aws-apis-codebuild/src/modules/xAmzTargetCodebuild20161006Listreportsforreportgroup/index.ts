import { Elysia } from 'elysia'
import {
  InvalidInputExceptionSchema,
  ListReportsForReportGroupInputSchema,
  ListReportsForReportGroupOutputSchema,
  NonEmptyStringSchema,
  PageSizeSchema,
  ReportArnsSchema,
  ReportFilterSchema,
  ReportStatusTypeSchema,
  ResourceNotFoundExceptionSchema,
  SortOrderTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006ListreportsforreportgroupModel } from './model'

export const xAmzTargetCodebuild20161006Listreportsforreportgroup = new Elysia()
  .model({
    InvalidInputException: InvalidInputExceptionSchema,
    ListReportsForReportGroupInput: ListReportsForReportGroupInputSchema,
    ListReportsForReportGroupOutput: ListReportsForReportGroupOutputSchema,
    NonEmptyString: NonEmptyStringSchema,
    PageSize: PageSizeSchema,
    ReportArns: ReportArnsSchema,
    ReportFilter: ReportFilterSchema,
    ReportStatusType: ReportStatusTypeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SortOrderType: SortOrderTypeSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=CodeBuild_20161006.ListReportsForReportGroup',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetCodebuild20161006ListreportsforreportgroupModel.ListReportsForReportGroupQuery,
      headers:
        XAmzTargetCodebuild20161006ListreportsforreportgroupModel.ListReportsForReportGroupHeaders,
      body: 'ListReportsForReportGroupInput',
      response: {
        200: 'ListReportsForReportGroupOutput',
        480: 'InvalidInputException',
        481: 'ResourceNotFoundException',
      },
      detail: {
        tags: [],
        description:
          ' Returns a list of ARNs for the reports that belong to a <code>ReportGroup</code>. ',
        operationId: 'ListReportsForReportGroup',
      },
    },
  )
