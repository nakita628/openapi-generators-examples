import { Elysia } from 'elysia'
import {
  DescribeTestCasesInputSchema,
  DescribeTestCasesOutputSchema,
  InvalidInputExceptionSchema,
  NonEmptyStringSchema,
  PageSizeSchema,
  ResourceNotFoundExceptionSchema,
  StringSchema,
  TestCaseSchema,
  TestCaseFilterSchema,
  TestCasesSchema,
  TimestampSchema,
  WrapperLongSchema,
} from '../../components/schemas'
import { XAmzTargetCodebuild20161006DescribetestcasesModel } from './model'

export const xAmzTargetCodebuild20161006Describetestcases = new Elysia()
  .model({
    DescribeTestCasesInput: DescribeTestCasesInputSchema,
    DescribeTestCasesOutput: DescribeTestCasesOutputSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    PageSize: PageSizeSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    String: StringSchema,
    TestCase: TestCaseSchema,
    TestCaseFilter: TestCaseFilterSchema,
    TestCases: TestCasesSchema,
    Timestamp: TimestampSchema,
    WrapperLong: WrapperLongSchema,
  })
  .post('/#X-Amz-Target=CodeBuild_20161006.DescribeTestCases', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetCodebuild20161006DescribetestcasesModel.DescribeTestCasesQuery,
    headers: XAmzTargetCodebuild20161006DescribetestcasesModel.DescribeTestCasesHeaders,
    body: 'DescribeTestCasesInput',
    response: {
      200: 'DescribeTestCasesOutput',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description: ' Returns a list of details about test cases for a report. ',
      operationId: 'DescribeTestCases',
    },
  })
