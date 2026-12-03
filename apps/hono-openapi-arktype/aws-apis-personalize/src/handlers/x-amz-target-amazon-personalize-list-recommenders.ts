import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InvalidNextTokenExceptionSchema,
  ListRecommendersResponseSchema,
  ListRecommendersRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeListRecommendersHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.ListRecommenders',
  describeRoute({
    operationId: 'ListRecommenders',
    description:
      'Returns a list of recommenders in a given Domain dataset group. When a Domain dataset group is not specified, all the recommenders associated with the account are listed. The response provides the properties for each recommender, including the Amazon Resource Name (ARN). For more information on recommenders, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateRecommender.html">CreateRecommender</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListRecommendersResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InvalidNextTokenException',
        content: { 'application/json': { schema: resolver(InvalidNextTokenExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'maxResults?': 'string', 'nextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonPersonalize.ListRecommenders'",
    }),
  ),
  validator('json', ListRecommendersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
