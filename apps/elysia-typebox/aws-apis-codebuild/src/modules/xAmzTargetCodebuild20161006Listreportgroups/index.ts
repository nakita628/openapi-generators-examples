import { Elysia } from 'elysia'
import {
  InvalidInputExceptionSchema,
  ListReportGroupsInputSchema,
  ListReportGroupsOutputSchema,
  NonEmptyStringSchema,
  PageSizeSchema,
  ReportGroupArnsSchema,
  ReportGroupSortByTypeSchema,
  SortOrderTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006ListreportgroupsModel } from './model'

export const xAmzTargetCodebuild20161006Listreportgroups = new Elysia()
  .model({
    InvalidInputException: InvalidInputExceptionSchema,
    ListReportGroupsInput: ListReportGroupsInputSchema,
    ListReportGroupsOutput: ListReportGroupsOutputSchema,
    NonEmptyString: NonEmptyStringSchema,
    PageSize: PageSizeSchema,
    ReportGroupArns: ReportGroupArnsSchema,
    ReportGroupSortByType: ReportGroupSortByTypeSchema,
    SortOrderType: SortOrderTypeSchema,
    String: StringSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.ListReportGroups', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetCodebuild20161006ListreportgroupsModel.ListReportGroupsQuery,
    headers: XAmzTargetCodebuild20161006ListreportgroupsModel.ListReportGroupsHeaders,
    body: 'ListReportGroupsInput',
    response: { 200: 'ListReportGroupsOutput', 480: 'InvalidInputException' },
    detail: {
      tags: [],
      description:
        ' Gets a list ARNs for the report groups in the current Amazon Web Services account. ',
      operationId: 'ListReportGroups',
    },
  })
