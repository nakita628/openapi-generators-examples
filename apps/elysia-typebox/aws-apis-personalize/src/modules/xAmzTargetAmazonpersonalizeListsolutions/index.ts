import { Elysia } from 'elysia'
import {
  ArnSchema,
  DateSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListSolutionsRequestSchema,
  ListSolutionsResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  SolutionSummarySchema,
  SolutionsSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListsolutionsModel } from './model'

export const xAmzTargetAmazonpersonalizeListsolutions = new Elysia()
  .model({
    Arn: ArnSchema,
    Date: DateSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListSolutionsRequest: ListSolutionsRequestSchema,
    ListSolutionsResponse: ListSolutionsResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    SolutionSummary: SolutionSummarySchema,
    Solutions: SolutionsSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.ListSolutions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonpersonalizeListsolutionsModel.ListSolutionsQuery,
    headers: XAmzTargetAmazonpersonalizeListsolutionsModel.ListSolutionsHeaders,
    body: 'ListSolutionsRequest',
    response: {
      200: 'ListSolutionsResponse',
      480: 'InvalidInputException',
      481: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of solutions that use the given dataset group. When a dataset group is not specified, all the solutions associated with the account are listed. The response provides the properties for each solution, including the Amazon Resource Name (ARN). For more information on solutions, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a>.',
      operationId: 'ListSolutions',
    },
  })
