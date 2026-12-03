import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ElasticMapReduce.DescribeNotebookExecution'),
    }),
  ),
  validator('json', DescribeNotebookExecutionInputSchema),
  (c) => { throw new Error('Not implemented') },
)
