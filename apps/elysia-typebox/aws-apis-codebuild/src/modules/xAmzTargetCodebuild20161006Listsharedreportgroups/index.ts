import { Elysia } from 'elysia'
import {
  InvalidInputExceptionSchema,
  ListSharedReportGroupsInputSchema,
  ListSharedReportGroupsOutputSchema,
  NonEmptyStringSchema,
  PageSizeSchema,
  ReportGroupArnsSchema,
  SharedResourceSortByTypeSchema,
  SortOrderTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006ListsharedreportgroupsModel } from './model'

export const xAmzTargetCodebuild20161006Listsharedreportgroups = new Elysia()
  .model({
    InvalidInputException: InvalidInputExceptionSchema,
    ListSharedReportGroupsInput: ListSharedReportGroupsInputSchema,
    ListSharedReportGroupsOutput: ListSharedReportGroupsOutputSchema,
    NonEmptyString: NonEmptyStringSchema,
    PageSize: PageSizeSchema,
    ReportGroupArns: ReportGroupArnsSchema,
    SharedResourceSortByType: SharedResourceSortByTypeSchema,
    SortOrderType: SortOrderTypeSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=CodeBuild_20161006.ListSharedReportGroups',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetCodebuild20161006ListsharedreportgroupsModel.ListSharedReportGroupsQuery,
      headers: XAmzTargetCodebuild20161006ListsharedreportgroupsModel.ListSharedReportGroupsHeaders,
      body: 'ListSharedReportGroupsInput',
      response: { 200: 'ListSharedReportGroupsOutput', 480: 'InvalidInputException' },
      detail: {
        tags: [],
        description:
          ' Gets a list of report groups that are shared with other Amazon Web Services accounts or users. ',
        operationId: 'ListSharedReportGroups',
      },
    },
  )
