import { Elysia } from 'elysia'
import {
  ArnSchema,
  DateSchema,
  HyperParametersSchema,
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListRecommendersRequestSchema,
  ListRecommendersResponseSchema,
  MaxResultsSchema,
  NameSchema,
  NextTokenSchema,
  ParameterValueSchema,
  RecommenderConfigSchema,
  RecommenderSummarySchema,
  RecommendersSchema,
  StatusSchema,
  TransactionsPerSecondSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonpersonalizeListrecommendersModel } from './model'

export const xAmzTargetAmazonpersonalizeListrecommenders = new Elysia()
  .model({
    Arn: ArnSchema,
    Date: DateSchema,
    HyperParameters: HyperParametersSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListRecommendersRequest: ListRecommendersRequestSchema,
    ListRecommendersResponse: ListRecommendersResponseSchema,
    MaxResults: MaxResultsSchema,
    Name: NameSchema,
    NextToken: NextTokenSchema,
    ParameterValue: ParameterValueSchema,
    RecommenderConfig: RecommenderConfigSchema,
    RecommenderSummary: RecommenderSummarySchema,
    Recommenders: RecommendersSchema,
    Status: StatusSchema,
    TransactionsPerSecond: TransactionsPerSecondSchema,
  })
  .post('/#X-Amz-Target=AmazonPersonalize.ListRecommenders', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonpersonalizeListrecommendersModel.ListRecommendersQuery,
    headers: XAmzTargetAmazonpersonalizeListrecommendersModel.ListRecommendersHeaders,
    body: 'ListRecommendersRequest',
    response: {
      200: 'ListRecommendersResponse',
      480: 'InvalidInputException',
      481: 'InvalidNextTokenException',
    },
    detail: {
      tags: [],
      description:
        'Returns a list of recommenders in a given Domain dataset group. When a Domain dataset group is not specified, all the recommenders associated with the account are listed. The response provides the properties for each recommender, including the Amazon Resource Name (ARN). For more information on recommenders, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateRecommender.html">CreateRecommender</a>.',
      operationId: 'ListRecommenders',
    },
  })
