import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeSolutionVersionResponseSchema,
  DescribeSolutionVersionRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeDescribeSolutionVersionHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeSolutionVersion',
  describeRoute({
    operationId: 'DescribeSolutionVersion',
    description:
      'Describes a specific version of a solution. For more information on solutions, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateSolution.html">CreateSolution</a> ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeSolutionVersionResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'AmazonPersonalize.DescribeSolutionVersion'",
    }),
  ),
  validator('json', DescribeSolutionVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
