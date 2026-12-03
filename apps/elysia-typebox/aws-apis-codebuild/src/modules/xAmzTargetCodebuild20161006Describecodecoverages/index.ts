import { Elysia } from 'elysia'
import {
  CodeCoverageSchema,
  CodeCoveragesSchema,
  DescribeCodeCoveragesInputSchema,
  DescribeCodeCoveragesOutputSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  NonNegativeIntSchema,
  PageSizeSchema,
  PercentageSchema,
  ReportCodeCoverageSortByTypeSchema,
  SortOrderTypeSchema,
  StringSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006DescribecodecoveragesModel } from './model'

export const xAmzTargetCodebuild20161006Describecodecoverages = new Elysia()
  .model({
    CodeCoverage: CodeCoverageSchema,
    CodeCoverages: CodeCoveragesSchema,
    DescribeCodeCoveragesInput: DescribeCodeCoveragesInputSchema,
    DescribeCodeCoveragesOutput: DescribeCodeCoveragesOutputSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NonNegativeInt: NonNegativeIntSchema,
    PageSize: PageSizeSchema,
    Percentage: PercentageSchema,
    ReportCodeCoverageSortByType: ReportCodeCoverageSortByTypeSchema,
    SortOrderType: SortOrderTypeSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
  })
  .post(
    '/#X-Amz-Target=CodeBuild_20161006.DescribeCodeCoverages',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetCodebuild20161006DescribecodecoveragesModel.DescribeCodeCoveragesQuery,
      headers: XAmzTargetCodebuild20161006DescribecodecoveragesModel.DescribeCodeCoveragesHeaders,
      body: 'DescribeCodeCoveragesInput',
      response: { 200: 'DescribeCodeCoveragesOutput', 480: 'InvalidInputException' },
      detail: {
        tags: [],
        description: 'Retrieves one or more code coverage reports.',
        operationId: 'DescribeCodeCoverages',
      },
    },
  )
