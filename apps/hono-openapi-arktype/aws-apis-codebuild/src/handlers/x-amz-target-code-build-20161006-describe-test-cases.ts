import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeTestCasesOutputSchema,
  DescribeTestCasesInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006DescribeTestCasesHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DescribeTestCases',
  describeRoute({
    operationId: 'DescribeTestCases',
    description: ' Returns a list of details about test cases for a report. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeTestCasesOutputSchema) } },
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
      'x-amz-target': "'CodeBuild_20161006.DescribeTestCases'",
    }),
  ),
  validator('json', DescribeTestCasesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
