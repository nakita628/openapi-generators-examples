import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  DescribeDatasetImportJobResponseSchema,
  DescribeDatasetImportJobRequestSchema,
} from '../components'

export const xAmzTargetAmazonPersonalizeDescribeDatasetImportJobHandler = new Hono().post(
  '/#X-Amz-Target=AmazonPersonalize.DescribeDatasetImportJob',
  describeRoute({
    operationId: 'DescribeDatasetImportJob',
    description:
      'Describes the dataset import job created by <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateDatasetImportJob.html">CreateDatasetImportJob</a>, including the import job status.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeDatasetImportJobResponseSchema) },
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
      'x-amz-target': "'AmazonPersonalize.DescribeDatasetImportJob'",
    }),
  ),
  validator('json', DescribeDatasetImportJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
