import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  DescribeNotebookExecutionOutputSchema,
  DescribeNotebookExecutionInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceDescribeNotebookExecutionHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeNotebookExecution',
  describeRoute({
    operationId: 'DescribeNotebookExecution',
    description: 'Provides details of a notebook execution.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeNotebookExecutionOutputSchema) },
        },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': "'ElasticMapReduce.DescribeNotebookExecution'",
    }),
  ),
  validator('json', DescribeNotebookExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
