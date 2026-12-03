import { Elysia } from 'elysia'
import {
  ArnSchema,
  DateSchema,
  FailureReasonSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListSolutionVersionsRequestSchema,
  ListSolutionVersionsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  SolutionVersionSummarySchema,
  SolutionVersionsSchema,
  StatusSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListsolutionversionsModel } from './model'

export const xAmzTargetAmazonpersonalizeListsolutionversions = new Elysia()
  .model({
    Arn: ArnSchema,
    Date: DateSchema,
    FailureReason: FailureReasonSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListSolutionVersionsRequest: ListSolutionVersionsRequestSchema,
    ListSolutionVersionsResponse: ListSolutionVersionsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    SolutionVersionSummary: SolutionVersionSummarySchema,
    SolutionVersions: SolutionVersionsSchema,
    Status: StatusSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.ListSolutionVersions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonpersonalizeListsolutionversionsModel.ListSolutionVersionsQuery,
    headers: XAmzTargetAmazonpersonalizeListsolutionversionsModel.ListSolutionVersionsHeaders,
    body: 'ListSolutionVersionsRequest',
    response: {
      200: 'ListSolutionVersionsResponse',
      480: 'InvalidInputException',
      481: 'ResourceNotFoundException',
      482: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of solution versions for the given solution. When a solution is not specified, all the solution versions associated with the account are listed. The response provides the properties for each solution version, including the Amazon Resource Name (ARN).',
      operationId: 'ListSolutionVersions',
    },
  })
